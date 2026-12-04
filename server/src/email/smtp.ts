// A small SMTP client: enough to send through Gmail (or any provider) with an
// app password. Built on node:tls/net so deploys need no extra package.
//
//   port 465 → TLS from the first byte (SMTP_SECURE=true, Gmail's recommended setup)
//   port 587 → plain connection upgraded with STARTTLS
//
// Messages go out as UTF-8 text (and optional HTML), base64-encoded so any
// language and line length survive every relay.

import net from 'node:net';
import tls from 'node:tls';
import { randomUUID } from 'node:crypto';
import os from 'node:os';

export interface SmtpConfig {
  host: string;
  port: number;
  /** true = TLS from the start (465). false = STARTTLS (587). */
  secure: boolean;
  user: string;
  pass: string;
  /** e.g. `theprintmemory <orders@theprintmemory.com>` */
  from: string;
  /** Test seam: skip certificate checks (only for a local fake server). */
  insecureForTests?: boolean;
}

export interface SmtpMessage {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

class SmtpError extends Error {}

/** Reads SMTP responses, joining multi-line replies ("250-…" … "250 …"). */
function replies(socket: net.Socket) {
  let buffer = '';
  const waiting: ((reply: { code: number; text: string }) => void)[] = [];
  const ready: { code: number; text: string }[] = [];
  let lines: string[] = [];
  const onData = (chunk: Buffer) => {
    buffer += chunk.toString('utf8');
    let nl: number;
    while ((nl = buffer.indexOf('\r\n')) >= 0) {
      const line = buffer.slice(0, nl);
      buffer = buffer.slice(nl + 2);
      lines.push(line);
      if (/^\d{3} /.test(line) || /^\d{3}$/.test(line)) {
        const reply = { code: Number(line.slice(0, 3)), text: lines.map(l => l.slice(4)).join('\n') };
        lines = [];
        const next = waiting.shift();
        if (next) next(reply);
        else ready.push(reply);
      }
    }
  };
  socket.on('data', onData);
  return {
    next(timeoutMs = 30_000): Promise<{ code: number; text: string }> {
      const queued = ready.shift();
      if (queued) return Promise.resolve(queued);
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new SmtpError('SMTP server did not answer in time')), timeoutMs);
        waiting.push(reply => { clearTimeout(timer); resolve(reply); });
      });
    },
    detach: () => socket.off('data', onData),
  };
}

const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64');
const wrap76 = (s: string) => s.replace(/.{1,76}/g, '$&\r\n');
/** RFC 2047 encoded-word for headers that may hold non-ASCII text. */
const header = (s: string) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${b64(s)}?=`);
/** Encodes the display name of `Name <addr>` while keeping the address readable. */
function addressHeader(value: string) {
  const m = /^\s*(.*?)\s*<([^>]+)>\s*$/.exec(value);
  if (!m) return value.trim();
  return m[1] ? `${header(m[1].replace(/^"|"$/g, ''))} <${m[2]}>` : `<${m[2]}>`;
}
const bareAddress = (value: string) => (/<([^>]+)>/.exec(value)?.[1] ?? value).trim();

export function buildMime(cfg: SmtpConfig, msg: SmtpMessage): string {
  const domain = bareAddress(cfg.from).split('@')[1] || 'localhost';
  const lines = [
    `From: ${addressHeader(cfg.from)}`,
    `To: ${addressHeader(msg.to)}`,
    ...(msg.replyTo ? [`Reply-To: ${addressHeader(msg.replyTo)}`] : []),
    `Subject: ${header(msg.subject)}`,
    `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
    `Message-ID: <${randomUUID()}@${domain}>`,
    'MIME-Version: 1.0',
  ];
  const part = (type: string, body: string) => [`Content-Type: ${type}; charset=UTF-8`, 'Content-Transfer-Encoding: base64', '', wrap76(b64(body))].join('\r\n');
  if (!msg.html) return [...lines, part('text/plain', msg.text)].join('\r\n');
  const boundary = `=_tpm_${randomUUID()}`;
  return [
    ...lines,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    part('text/plain', msg.text),
    `--${boundary}`,
    part('text/html', msg.html),
    `--${boundary}--`,
    '',
  ].join('\r\n');
}

export async function sendSmtp(cfg: SmtpConfig, msg: SmtpMessage): Promise<void> {
  // SNI takes a hostname only; certificate checks still verify an IP address.
  const tlsOptions = { servername: net.isIP(cfg.host) ? undefined : cfg.host, rejectUnauthorized: !cfg.insecureForTests };
  let socket: net.Socket = cfg.secure
    ? tls.connect({ host: cfg.host, port: cfg.port, ...tlsOptions })
    : net.connect({ host: cfg.host, port: cfg.port });
  socket.setTimeout(60_000, () => socket.destroy(new SmtpError('SMTP connection timed out')));
  let failure: Error | null = null;
  socket.on('error', err => { failure = err; });

  await new Promise<void>((resolve, reject) => {
    socket.once(cfg.secure ? 'secureConnect' : 'connect', () => resolve());
    socket.once('error', reject);
  });

  let reader = replies(socket);
  const write = (line: string) => socket.write(`${line}\r\n`);
  const expect = async (codes: number[], what: string) => {
    const reply = await reader.next();
    if (failure) throw failure;
    if (!codes.includes(reply.code)) throw new SmtpError(`SMTP ${what} failed: ${reply.code} ${reply.text.split('\n')[0]}`);
    return reply;
  };
  const say = async (line: string, codes: number[], what: string) => { write(line); return expect(codes, what); };

  try {
    await expect([220], 'greeting');
    const host = os.hostname().replace(/[^A-Za-z0-9.-]/g, '') || 'localhost';
    let ehlo = await say(`EHLO ${host}`, [250], 'EHLO');

    if (!cfg.secure) {
      if (!/STARTTLS/i.test(ehlo.text)) throw new SmtpError('SMTP server does not offer STARTTLS — refusing to send a password in the clear');
      await say('STARTTLS', [220], 'STARTTLS');
      reader.detach();
      socket = tls.connect({ socket, ...tlsOptions });
      socket.on('error', err => { failure = err; });
      await new Promise<void>((resolve, reject) => { socket.once('secureConnect', () => resolve()); socket.once('error', reject); });
      reader = replies(socket);
      ehlo = await say(`EHLO ${host}`, [250], 'EHLO');
    }

    if (cfg.user) {
      await say(`AUTH PLAIN ${b64(`\u0000${cfg.user}\u0000${cfg.pass}`)}`, [235], 'login (check SMTP_USER and the app password)');
    }
    await say(`MAIL FROM:<${bareAddress(cfg.from)}>`, [250], 'MAIL FROM');
    await say(`RCPT TO:<${bareAddress(msg.to)}>`, [250, 251], 'recipient');
    await say('DATA', [354], 'DATA');
    // Dot-stuffing: a line starting with "." would otherwise end the message early.
    const body = buildMime(cfg, msg).replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..');
    socket.write(`${body}\r\n.\r\n`);
    await expect([250], 'message delivery');
    write('QUIT');
  } finally {
    socket.end();
  }
}

/** The configured mailbox, or null when SMTP is not set up. */
export function smtpFromEnv(): SmtpConfig | null {
  const e = process.env;
  const host = e.SMTP_HOST?.trim();
  // All three are needed; a half-filled .env stays on the file transport instead of failing every email.
  if (!host || !e.SMTP_USER?.trim() || !e.SMTP_PASS?.trim()) return null;
  const port = Number(e.SMTP_PORT) || 465;
  const secure = e.SMTP_SECURE ? !/^(0|false|no)$/i.test(e.SMTP_SECURE.trim()) : port === 465;
  const user = e.SMTP_USER?.trim() ?? '';
  return {
    host,
    port,
    secure,
    user,
    // Gmail shows app passwords in groups of four; the spaces are not part of it.
    pass: (e.SMTP_PASS ?? '').replace(/\s+/g, ''),
    from: e.MAIL_FROM?.trim() || `${e.BUSINESS_NAME?.trim() || 'theprintmemory'} <${user}>`,
  };
}
