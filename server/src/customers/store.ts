// Customer accounts, their sessions and their orders.

import { randomUUID } from 'node:crypto';
import type { Address, Customer, CustomerOrder } from '../../../shared/account.ts';
import { db, toOrderRecord, type OrderRow } from '../db.ts';

type UserRow = {
  id: string;
  name: string;
  email: string;
  /** Empty for accounts that only use Google. */
  password_hash: string;
  failed_attempts: number;
  locked_until: string | null;
  google_sub: string | null;
  phone: string | null;
  address: string | null;
  email_verified_at: string | null;
};

const toCustomer = (r: UserRow): Customer => ({
  id: r.id,
  name: r.name,
  email: r.email,
  phone: r.phone ?? '',
  address: r.address ? (JSON.parse(r.address) as Address) : null,
  hasPassword: Boolean(r.password_hash),
  hasGoogle: Boolean(r.google_sub),
});

const byEmail = db.prepare('SELECT * FROM users WHERE email = ?');
const byId = db.prepare('SELECT * FROM users WHERE id = ?');
const byGoogle = db.prepare('SELECT * FROM users WHERE google_sub = ?');
const insert = db.prepare('INSERT INTO users (id, name, email, password_hash, google_sub, created_at, email_verified_at) VALUES (?, ?, ?, ?, ?, ?, ?)');
const verify = db.prepare('UPDATE users SET email_verified_at = COALESCE(email_verified_at, ?) WHERE id = ?');
const fail = db.prepare(`UPDATE users SET
  locked_until = CASE WHEN failed_attempts + 1 >= ? THEN ? ELSE NULL END,
  failed_attempts = CASE WHEN failed_attempts + 1 >= ? THEN 0 ELSE failed_attempts + 1 END
  WHERE id = ?`);
const clear = db.prepare('UPDATE users SET failed_attempts = 0, locked_until = NULL WHERE id = ?');
const profile = db.prepare('UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?');
const password = db.prepare('UPDATE users SET password_hash = ?, failed_attempts = 0, locked_until = NULL WHERE id = ?');
const linkGoogle = db.prepare("UPDATE users SET google_sub = ?, password_hash = '', failed_attempts = 0, locked_until = NULL, email_verified_at = COALESCE(email_verified_at, ?) WHERE id = ?");
const linkGoogleKeep = db.prepare('UPDATE users SET google_sub = ? WHERE id = ?');

export const users = {
  /** Includes the hash and lockout state — for the auth routes only. */
  rawByEmail: (email: string) => (byEmail.get(email.toLowerCase()) as UserRow | undefined) ?? null,
  rawById: (id: string) => (byId.get(id) as UserRow | undefined) ?? null,
  byGoogleSub(sub: string): Customer | null {
    const row = byGoogle.get(sub) as UserRow | undefined;
    return row ? toCustomer(row) : null;
  },
  get(id: string): Customer | null {
    const row = users.rawById(id);
    return row ? toCustomer(row) : null;
  },
  /** New accounts are created only once their email is proven, by a code or by Google. */
  create(name: string, email: string, passwordHash: string, googleSub: string | null = null): Customer {
    const id = randomUUID();
    const now = new Date().toISOString();
    insert.run(id, name, email, passwordHash, googleSub, now, now);
    return users.get(id)!;
  },
  isVerified: (row: UserRow) => Boolean(row.email_verified_at),
  markVerified: (id: string) => void verify.run(new Date().toISOString(), id),
  /**
   * Attaches Google to an existing email account. If the address was never proven
   * (an account from before email codes), whoever chose that password may not own
   * it, so the password and every open session are dropped. A verified account
   * keeps its password: both ways in belong to the same person.
   */
  linkGoogle(id: string, sub: string): Customer {
    const row = users.rawById(id);
    if (row?.email_verified_at) {
      linkGoogleKeep.run(sub, id);
    } else {
      linkGoogle.run(sub, new Date().toISOString(), id);
      sessions.destroyAll(id);
    }
    return users.get(id)!;
  },
  /** Counts a wrong password; reaching `max` locks the account until `until` and restarts the count. */
  recordFailure: (id: string, max: number, until: string) => void fail.run(max, until, max, id),
  clearFailures: (id: string) => void clear.run(id),
  updateProfile: (id: string, name: string, phone: string, address: Address | null) =>
    void profile.run(name, phone, address ? JSON.stringify(address) : null, id),
  setPassword: (id: string, hash: string) => void password.run(hash, id),
};

const sessionInsert = db.prepare('INSERT INTO user_sessions (id, user_id, expires_at) VALUES (?, ?, ?)');
const sessionUser = db.prepare('SELECT user_id FROM user_sessions WHERE id = ? AND expires_at > ?');
const sessionTouch = db.prepare('UPDATE user_sessions SET expires_at = ? WHERE id = ?');
const sessionDelete = db.prepare('DELETE FROM user_sessions WHERE id = ?');
const sessionDeleteAll = db.prepare('DELETE FROM user_sessions WHERE user_id = ?');
const sessionPurge = db.prepare('DELETE FROM user_sessions WHERE expires_at <= ?');

export const sessions = {
  create: (id: string, userId: string, expiresAt: string) => void sessionInsert.run(id, userId, expiresAt),
  user(id: string): Customer | null {
    const row = sessionUser.get(id, new Date().toISOString()) as { user_id: string } | undefined;
    return row ? users.get(row.user_id) : null;
  },
  touch: (id: string, expiresAt: string) => void sessionTouch.run(expiresAt, id),
  destroy: (id: string) => void sessionDelete.run(id),
  destroyAll: (userId: string) => void sessionDeleteAll.run(userId),
  purgeExpired: () => void sessionPurge.run(new Date().toISOString()),
};

const orderAssign = db.prepare('UPDATE orders SET user_id = ? WHERE id = ?');
const orderList = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 50');
const orderOwner = db.prepare('SELECT user_id FROM orders WHERE id = ?');

export const customerOrders = {
  assign: (orderId: string, userId: string) => void orderAssign.run(userId, orderId),
  /** The account that placed an order, or null for orders from before accounts existed. */
  ownerOf: (orderId: string) => ((orderOwner.get(orderId) as { user_id: string | null } | undefined)?.user_id ?? null),
  // Matched on the account, never on the email typed at checkout: emails are not verified.
  list(userId: string): CustomerOrder[] {
    return (orderList.all(userId) as OrderRow[]).map(toOrderRecord).map(o => ({
      id: o.id,
      createdAt: o.createdAt,
      status: o.status,
      paymentMethod: o.paymentMethod,
      paymentStatus: o.paymentStatus,
      items: o.items.map(({ projectId, title, templateSlug, pages, qty, options, unitPrice }) => ({ projectId, title, templateSlug, pages, qty, options, unitPrice })),
      totals: o.totals,
      delivery: o.customer,
      carrier: o.carrier,
      trackingNumber: o.trackingNumber,
      shippedAt: o.shippedAt,
      deliveredAt: o.deliveredAt,
    }));
  },
};
