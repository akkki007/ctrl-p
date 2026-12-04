// One-time email codes: verifying a new account, confirming an older unverified
// one at log-in, and resetting a password.
//
// Only a hash of each code is stored. A code works once, for CODE_MINUTES, and
// allows MAX_GUESSES tries; asking for a new one replaces the old. Sending is
// limited per address so the form cannot be used to flood someone's inbox.

import { createHash, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import { db } from '../db.ts';
import type { CodePurpose } from '../email/index.ts';

export const CODE_MINUTES = 10;
const MAX_GUESSES = 5;
const RESEND_AFTER_MS = 60 * 1000;
const MAX_PER_HOUR = 6;

db.exec(`
  CREATE TABLE IF NOT EXISTS email_codes (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    purpose TEXT NOT NULL,
    code_hash TEXT NOT NULL,
    payload TEXT,
    attempts INTEGER NOT NULL DEFAULT 0,
    used INTEGER NOT NULL DEFAULT 0,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS email_codes_lookup ON email_codes (email, purpose, created_at);
`);

type Row = { id: string; email: string; purpose: string; code_hash: string; payload: string | null; attempts: number; used: number; expires_at: string; created_at: string };

const hashCode = (id: string, code: string) => createHash('sha256').update(`${id}:${code}`).digest('hex');

const latestStmt = db.prepare('SELECT * FROM email_codes WHERE email = ? AND purpose = ? ORDER BY created_at DESC LIMIT 1');
const recentCountStmt = db.prepare('SELECT COUNT(*) AS n FROM email_codes WHERE email = ? AND created_at > ?');
const retireStmt = db.prepare('UPDATE email_codes SET used = 1 WHERE email = ? AND purpose = ? AND used = 0');
const insertStmt = db.prepare('INSERT INTO email_codes (id, email, purpose, code_hash, payload, expires_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)');
const attemptStmt = db.prepare('UPDATE email_codes SET attempts = attempts + 1 WHERE id = ?');
const useStmt = db.prepare('UPDATE email_codes SET used = 1 WHERE id = ?');
const purgeStmt = db.prepare('DELETE FROM email_codes WHERE created_at < ?');

export type IssueResult = { ok: true; code: string } | { ok: false; error: string; status: number };

/** Creates a fresh code for this address and purpose, retiring any earlier one. */
export function issueCode(email: string, purpose: CodePurpose, payload: unknown = null): IssueResult {
  const now = Date.now();
  const last = latestStmt.get(email, purpose) as Row | undefined;
  if (last && now - Date.parse(last.created_at) < RESEND_AFTER_MS) {
    const wait = Math.ceil((RESEND_AFTER_MS - (now - Date.parse(last.created_at))) / 1000);
    return { ok: false, status: 429, error: `Please wait ${wait} seconds before asking for another code` };
  }
  const { n } = recentCountStmt.get(email, new Date(now - 60 * 60 * 1000).toISOString()) as { n: number };
  if (n >= MAX_PER_HOUR) return { ok: false, status: 429, error: 'Too many codes sent to this address — try again in an hour' };

  retireStmt.run(email, purpose);
  const id = randomUUID();
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  insertStmt.run(id, email, purpose, hashCode(id, code), payload === null ? null : JSON.stringify(payload), new Date(now + CODE_MINUTES * 60 * 1000).toISOString(), new Date(now).toISOString());
  return { ok: true, code };
}

/** The payload stored with the latest code, so "resend" can issue a new code for the same request. */
export function pendingPayload<T>(email: string, purpose: CodePurpose): T | null | undefined {
  const last = latestStmt.get(email, purpose) as Row | undefined;
  if (!last || Date.now() - Date.parse(last.created_at) > 60 * 60 * 1000) return undefined;
  return last.payload ? (JSON.parse(last.payload) as T) : null;
}

export type CheckResult<T> = { ok: true; payload: T | null } | { ok: false; error: string; status: number };

/** Checks a code the customer typed. A correct code is used up; wrong guesses are counted. */
export function checkCode<T>(email: string, purpose: CodePurpose, code: string): CheckResult<T> {
  const row = latestStmt.get(email, purpose) as Row | undefined;
  const typed = code.replace(/\D/g, '');
  if (!row || row.used) return { ok: false, status: 400, error: 'That code has expired — ask for a new one' };
  if (Date.parse(row.expires_at) < Date.now()) return { ok: false, status: 400, error: 'That code has expired — ask for a new one' };
  if (row.attempts >= MAX_GUESSES) return { ok: false, status: 429, error: 'Too many wrong codes — ask for a new one' };
  const expected = Buffer.from(row.code_hash, 'hex');
  const actual = Buffer.from(hashCode(row.id, typed), 'hex');
  if (typed.length !== 6 || !timingSafeEqual(expected, actual)) {
    attemptStmt.run(row.id);
    const left = MAX_GUESSES - row.attempts - 1;
    return { ok: false, status: 400, error: left > 0 ? `That code isn’t right — ${left} ${left === 1 ? 'try' : 'tries'} left` : 'Too many wrong codes — ask for a new one' };
  }
  useStmt.run(row.id);
  return { ok: true, payload: row.payload ? (JSON.parse(row.payload) as T) : null };
}

/** Housekeeping: codes are useless after a day. */
export const purgeOldCodes = () => Number(purgeStmt.run(new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()).changes);
