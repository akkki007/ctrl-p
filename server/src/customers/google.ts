// Verifies the ID token that Google's sign-in button hands to the browser.
// The browser's word is never enough: the signature is checked here against
// Google's published keys, along with who issued it and who it was issued for.

import { createPublicKey, verify, type JsonWebKey } from 'node:crypto';

export interface GoogleIdentity {
  sub: string;
  email: string;
  name: string;
}

type Key = JsonWebKey & { kid: string };

let cached: { keys: Key[]; until: number } | null = null;

async function googleKeys(): Promise<Key[]> {
  if (cached && cached.until > Date.now()) return cached.keys;
  const res = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!res.ok) throw new Error(`Google keys request failed (${res.status})`);
  const maxAge = Number(/max-age=(\d+)/.exec(res.headers.get('cache-control') ?? '')?.[1] ?? 3600);
  cached = { keys: ((await res.json()) as { keys: Key[] }).keys, until: Date.now() + maxAge * 1000 };
  return cached.keys;
}

const decode = (part: string) => JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));

/** Returns who the token belongs to, or null if it should not be trusted. */
export async function verifyGoogleToken(token: string, clientId: string, keys: () => Promise<Key[]> = googleKeys): Promise<GoogleIdentity | null> {
  const [head, body, signature, extra] = token.split('.');
  if (!head || !body || !signature || extra !== undefined) return null;
  let header: { alg?: string; kid?: string };
  let claims: { iss?: string; aud?: string; exp?: number; sub?: string; email?: string; email_verified?: boolean; name?: string };
  try {
    header = decode(head);
    claims = decode(body);
  } catch {
    return null;
  }
  if (header.alg !== 'RS256') return null;
  const key = (await keys()).find(k => k.kid === header.kid);
  if (!key) return null;
  const signed = verify('RSA-SHA256', Buffer.from(`${head}.${body}`), createPublicKey({ key, format: 'jwk' }), Buffer.from(signature, 'base64url'));
  if (!signed) return null;
  if (claims.iss !== 'accounts.google.com' && claims.iss !== 'https://accounts.google.com') return null;
  if (claims.aud !== clientId) return null;
  if (!claims.exp || claims.exp * 1000 <= Date.now()) return null;
  if (!claims.sub || !claims.email || claims.email_verified !== true) return null;
  return { sub: claims.sub, email: claims.email.toLowerCase(), name: claims.name?.slice(0, 80) || claims.email.split('@')[0] };
}
