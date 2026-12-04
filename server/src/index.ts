import './env.ts';
import express, { type ErrorRequestHandler } from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MulterError } from 'multer';
import { adminRouter } from './admin/router.ts';
import { purgeExpiredSessions } from './admin/auth.ts';
import { customerRouter } from './customers/router.ts';
import { sessions as customerSessions } from './customers/store.ts';
import { purgeOldCodes } from './customers/codes.ts';
import { geoRouter } from './geo.ts';
import { ordersRouter, ValidationError } from './orders.ts';
import { startPrintWorker } from './print/queue.ts';
import { emailDelivers } from './email/index.ts';

const PORT = Number(process.env.PORT ?? 8787);
const WEB_DIST = fileURLToPath(new URL('../../web/dist', import.meta.url));
const serveWeb = process.argv.includes('--prod') || process.env.NODE_ENV === 'production';

const app = express();
app.disable('x-powered-by');
// Behind nginx on the same machine: take the visitor's address from it, so the sign-in
// rate limits apply per visitor instead of to everyone at once.
if (process.env.TRUST_PROXY === 'loopback') app.set('trust proxy', 'loopback');
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/admin', adminRouter);
app.use('/api/auth', customerRouter);
app.use('/api/geo', geoRouter);
app.use('/api', ordersRouter);
app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

if (serveWeb && existsSync(WEB_DIST)) {
  app.use(express.static(WEB_DIST, { maxAge: '7d', index: false }));
  app.get('/{*path}', (_req, res) => res.sendFile('index.html', { root: WEB_DIST }));
}

const onError: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ValidationError) return res.status(422).json({ error: 'Please check the highlighted fields', fields: err.fields });
  if (err instanceof MulterError) return res.status(413).json({ error: `Upload rejected: ${err.message}` });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on our side' });
};
app.use(onError);

const HOST = process.env.HOST || undefined;

app.listen(PORT, HOST as string, () => {
  console.log(`theprintmemory API on http://localhost:${PORT}${serveWeb ? ' (serving web/dist)' : ''}`);
  startPrintWorker();
  if (!emailDelivers()) console.warn(`[email] SMTP is not set up — sign-up codes and order emails are only written to ${serveWeb ? 'disk' : 'server/data/emails'}. Fill in SMTP_HOST, SMTP_USER and SMTP_PASS.`);
  const purge = () => { purgeExpiredSessions(); customerSessions.purgeExpired(); purgeOldCodes(); };
  purge();
  setInterval(purge, 60 * 60 * 1000).unref();
});
