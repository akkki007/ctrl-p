// Customer sign-up, log-in and sessions, mounted at /api/auth.
//
// Separate from admin accounts on purpose: different tables and a different
// cookie, so nothing a customer does can ever produce a staff session. Password
// hashing, the cookie reader and the cross-site guard are shared with admin.

import { Router, type Request, type Response } from 'express';
import { randomUUID } from 'node:crypto';
import { PASSWORD_MAX, PASSWORD_MIN, type Address } from '../../../shared/account.ts';
import { csrfGuard, hashPassword, ipRateLimit, readCookie, verifyPassword } from '../admin/auth.ts';
import { verifyGoogleToken } from './google.ts';
import { customerOrders, sessions, users } from './store.ts';

const SESSION_COOKIE = 'tpm_user';
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;
const WRONG = 'Email or password is incorrect';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function cookie(value: string, maxAgeMs: number) {
  const secure = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
  // Lax, so someone arriving from a link in an email or chat is still signed in.
  return `${SESSION_COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(maxAgeMs / 1000)}${secure ? '; Secure' : ''}`;
}

function startSession(req: Request, res: Response, userId: string) {
  // Signing in again replaces this browser's old session instead of stacking them.
  const previous = readCookie(req, SESSION_COOKIE);
  if (previous) sessions.destroy(previous);
  const id = randomUUID();
  sessions.create(id, userId, new Date(Date.now() + SESSION_MS).toISOString());
  res.append('Set-Cookie', cookie(id, SESSION_MS));
}

/** The signed-in customer for this request, if any. */
export function currentCustomer(req: Request) {
  const id = readCookie(req, SESSION_COOKIE);
  return id ? sessions.user(id) : null;
}

const googleClientId = () => process.env.GOOGLE_CLIENT_ID?.trim() || null;

export const customerRouter = Router();

customerRouter.use(csrfGuard);

/** Who is signed in. Answers `user: null` rather than 401: being signed out is normal. */
customerRouter.get('/me', (req, res) => {
  res.set('Cache-Control', 'no-store');
  const id = readCookie(req, SESSION_COOKIE);
  const user = id ? sessions.user(id) : null;
  if (!id || !user) return res.json({ user: null });
  sessions.touch(id, new Date(Date.now() + SESSION_MS).toISOString());
  res.append('Set-Cookie', cookie(id, SESSION_MS));
  res.json({ user });
});

customerRouter.post('/signup', ipRateLimit(20), async (req, res) => {
  const name = str(req.body?.name, 80);
  const email = str(req.body?.email, 160).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  const fields: Record<string, string> = {};
  if (!name) fields.name = 'Enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = 'Enter a valid email';
  if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) fields.password = `Use at least ${PASSWORD_MIN} characters`;
  if (Object.keys(fields).length) return res.status(422).json({ error: 'Please check the highlighted fields', fields });

  const hash = await hashPassword(password);
  // Checked after hashing, with no await before the insert, so two sign-ups cannot both pass.
  if (users.rawByEmail(email)) return res.status(409).json({ error: 'An account with this email already exists — log in instead' });
  const user = users.create(name, email, hash);
  startSession(req, res, user.id);
  res.status(201).json({ user });
});

/** What the browser needs to draw the popup. A client ID is public by design. */
customerRouter.get('/config', (_req, res) => res.json({ googleClientId: googleClientId() }));

customerRouter.post('/google', ipRateLimit(30), async (req, res) => {
  const clientId = googleClientId();
  if (!clientId) return res.status(404).json({ error: 'Google sign-in is not set up' });
  const credential = typeof req.body?.credential === 'string' ? req.body.credential : '';
  const who = credential ? await verifyGoogleToken(credential, clientId) : null;
  if (!who) return res.status(401).json({ error: 'Google sign-in failed — please try again' });

  let user = users.byGoogleSub(who.sub);
  if (!user) {
    const existing = users.rawByEmail(who.email);
    user = existing ? users.linkGoogle(existing.id, who.sub) : users.create(who.name, who.email, '', who.sub);
  }
  startSession(req, res, user.id);
  res.json({ user });
});

let decoy: Promise<string> | null = null;

customerRouter.post('/login', ipRateLimit(20), async (req, res) => {
  const email = str(req.body?.email, 160).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password.slice(0, PASSWORD_MAX) : '';
  if (!email || !password) return res.status(400).json({ error: 'Enter your email and password' });

  const row = users.rawByEmail(email);
  if (row?.locked_until && new Date(row.locked_until) > new Date()) {
    return res.status(429).json({ error: 'Too many failed attempts — try again in a few minutes' });
  }
  // Spend the same time whether or not the account exists.
  decoy ??= hashPassword(randomUUID());
  // `||` also covers Google-only accounts, whose stored password is empty.
  const matched = await verifyPassword(password, row?.password_hash || (await decoy));
  if (!row) return res.status(401).json({ error: WRONG });
  if (!matched) {
    users.recordFailure(row.id, MAX_FAILED_ATTEMPTS, new Date(Date.now() + LOCKOUT_MS).toISOString());
    return res.status(401).json({ error: WRONG });
  }
  users.clearFailures(row.id);
  startSession(req, res, row.id);
  res.json({ user: users.get(row.id) });
});

customerRouter.post('/logout', (req, res) => {
  const id = readCookie(req, SESSION_COOKIE);
  if (id) sessions.destroy(id);
  res.append('Set-Cookie', cookie('', 0));
  res.json({ ok: true });
});

// --- the signed-in customer's own data -------------------------------------

function signedIn(req: Request, res: Response) {
  const user = currentCustomer(req);
  if (!user) res.status(401).json({ error: 'Please log in again' });
  return user;
}

customerRouter.get('/orders', (req, res) => {
  const user = signedIn(req, res);
  if (!user) return;
  res.set('Cache-Control', 'no-store');
  res.json({ orders: customerOrders.list(user.id) });
});

customerRouter.patch('/profile', (req, res) => {
  const user = signedIn(req, res);
  if (!user) return;
  const name = str(req.body?.name, 80);
  const phone = str(req.body?.phone, 30);
  const a = req.body?.address ?? {};
  const address: Address = {
    address1: str(a.address1, 200),
    address2: str(a.address2, 200),
    city: str(a.city, 80),
    state: str(a.state, 80),
    postalCode: str(a.postalCode, 12),
    country: str(a.country, 80) || 'India',
  };
  // The address is optional, but half of one is no use to a courier.
  const hasAddress = Boolean(address.address1 || address.city || address.state || address.postalCode);

  const fields: Record<string, string> = {};
  if (!name) fields.name = 'Enter your name';
  if (phone && phone.replace(/\D/g, '').length < 8) fields.phone = 'Enter a valid phone number';
  if (hasAddress) {
    for (const key of ['address1', 'city', 'state'] as const) if (!address[key]) fields[key] = 'Required';
    if (!/^[A-Za-z0-9 -]{3,12}$/.test(address.postalCode)) fields.postalCode = 'Enter a valid postal code';
  }
  if (Object.keys(fields).length) return res.status(422).json({ error: 'Please check the highlighted fields', fields });

  users.updateProfile(user.id, name, phone, hasAddress ? address : null);
  res.json({ user: users.get(user.id) });
});

/** Changes the password, or sets a first one on a Google-only account. */
customerRouter.post('/password', ipRateLimit(20), async (req, res) => {
  const user = signedIn(req, res);
  if (!user) return;
  const current = typeof req.body?.current === 'string' ? req.body.current.slice(0, PASSWORD_MAX) : '';
  const next = typeof req.body?.next === 'string' ? req.body.next : '';
  if (next.length < PASSWORD_MIN || next.length > PASSWORD_MAX) {
    return res.status(422).json({ error: 'Please check the highlighted fields', fields: { next: `Use at least ${PASSWORD_MIN} characters` } });
  }
  const stored = users.rawById(user.id)!.password_hash;
  if (stored && !(await verifyPassword(current, stored))) {
    return res.status(422).json({ error: 'Please check the highlighted fields', fields: { current: 'That isn’t your current password' } });
  }
  users.setPassword(user.id, await hashPassword(next));
  // Signs out every other device.
  sessions.destroyAll(user.id);
  startSession(req, res, user.id);
  res.json({ user: users.get(user.id) });
});
