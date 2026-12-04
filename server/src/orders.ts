import { Router, type Request } from 'express';
import multer from 'multer';
import { randomInt } from 'node:crypto';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { bookPrice, cartTotals, SHIPPING, type ShippingKey } from '../../shared/pricing.ts';
import type { OrderRecord } from '../../shared/types.ts';
import { shipByDate } from '../../shared/admin.ts';
import { csrfGuard } from './admin/auth.ts';
import { orderEvents } from './admin/store.ts';
import { sendEmail, emailTransportName } from './email/index.ts';
import { currentCustomer } from './customers/router.ts';
import { customerOrders, users } from './customers/store.ts';
import { orders } from './db.ts';
import { itemDir } from './paths.ts';
import { enqueueOrder } from './print/queue.ts';
import { parseOrderPayload, parsePreflight, ValidationError } from './validate.ts';

const ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newOrderId = () => 'TPM-' + Array.from({ length: 8 }, () => ID_ALPHABET[randomInt(ID_ALPHABET.length)]).join('');
const ORDER_ID = /^TPM-[A-Z2-9]{8}$/;

const upload = multer({
  storage: multer.diskStorage({
    destination(req, _file, cb) {
      const dir = path.join(itemDir(String(req.params.id), Number(req.params.index)), 'pages');
      mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename(_req, file, cb) {
      const safe = path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_');
      cb(null, safe);
    },
  }),
  limits: { fileSize: 25 * 1024 * 1024, files: 130, fieldSize: 8 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    cb(null, file.mimetype === 'image/jpeg' || file.mimetype === 'image/png');
  },
});

/** What the customer-facing confirmation page may see. */
function publicView(o: OrderRecord) {
  const [user, domain] = o.customer.email.split('@');
  return {
    ...o,
    customer: {
      name: o.customer.name,
      email: `${user.slice(0, 2)}•••@${domain}`,
      city: o.customer.city,
      state: o.customer.state,
      country: o.customer.country,
    },
  };
}

const findOrder = (req: Request) => {
  const id = String(req.params.id);
  return ORDER_ID.test(id) ? orders.get(id) : null;
};

/** The order, only if the signed-in customer placed it. Anyone else gets the same "not found". */
function ownOrder(req: Request) {
  const order = findOrder(req);
  const account = currentCustomer(req);
  if (!order || !account || customerOrders.ownerOf(order.id) !== account.id) return null;
  return order;
}

export const ordersRouter = Router();

// Orders are placed with the session cookie, so other sites must not be able to post them.
ordersRouter.use(csrfGuard);

ordersRouter.post('/quote', (req, res) => {
  const items = Array.isArray(req.body?.items) ? req.body.items : [];
  const shipping: ShippingKey = req.body?.shipping in SHIPPING ? req.body.shipping : 'standard';
  try {
    const lines = items.slice(0, 10).map((i: any) => ({ options: i.options, pages: Number(i.pages), qty: Number(i.qty) }));
    res.json(cartTotals(lines, shipping, req.body?.promoCode));
  } catch {
    res.status(400).json({ error: 'Could not price this cart' });
  }
});

ordersRouter.post('/orders', (req, res) => {
  // Orders always belong to an account: that is what lets only the customer upload
  // pages to it, see it, and find it later under "My orders".
  const account = currentCustomer(req);
  if (!account) return res.status(401).json({ error: 'Please log in to place your order' });
  const payload = parseOrderPayload(req.body);
  const totals = cartTotals(payload.items, payload.shipping, payload.promoCode);
  const createdAt = new Date().toISOString();
  const order: OrderRecord = {
    id: newOrderId(),
    createdAt,
    updatedAt: createdAt,
    status: 'awaiting_files',
    paymentStatus: payload.paymentMethod === 'cod' ? 'cod' : 'pending',
    paymentMethod: payload.paymentMethod,
    customer: payload.customer,
    items: payload.items.map(i => ({ ...i, unitPrice: bookPrice(i.options, i.pages).unit, filesReceived: 0, preflight: null })),
    totals,
    shippingMethod: payload.shipping,
    shipBy: shipByDate(createdAt, payload.shipping),
    carrier: null,
    trackingNumber: null,
    shippedAt: null,
    deliveredAt: null,
    cancelledAt: null,
    cancelReason: null,
    holdReason: null,
    holdFrom: null,
    assignedTo: null,
    tags: [],
  };
  orders.insert(order);
  customerOrders.assign(order.id, account.id);
  // Remember the first address used, so the next checkout is already filled in.
  if (!account.address) {
    const { address1, address2, city, state, postalCode, country, phone } = order.customer;
    users.updateProfile(account.id, account.name, account.phone || phone, { address1, address2, city, state, postalCode, country });
  }
  orderEvents.record({
    orderId: order.id,
    type: 'created',
    toStatus: order.status,
    actorType: 'customer',
    actorName: order.customer.name,
    note: `${order.items.length} diary(s), ${order.items.reduce((n, i) => n + i.qty, 0)} book(s)`,
    data: { total: order.totals.total, paymentMethod: order.paymentMethod, shipping: order.shippingMethod },
  });
  res.status(201).json({
    order: publicView(order),
    uploads: order.items.map((item, index) => ({ index, expectedFiles: item.pages + 2, url: `/api/orders/${order.id}/items/${index}/files` })),
  });
});

ordersRouter.post('/orders/:id/items/:index/files', (req, res, next) => {
  const order = ownOrder(req);
  const index = Number(req.params.index);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  if (!Number.isInteger(index) || !order.items[index]) return res.status(404).json({ error: 'Item not found' });
  if (order.status !== 'awaiting_files') return res.status(409).json({ error: 'Files already received for this order' });

  rmSync(itemDir(order.id, index), { recursive: true, force: true });
  upload.array('pages', 130)(req, res, err => {
    if (err) return next(err);
    const files = (req.files as Express.Multer.File[] | undefined) ?? [];
    const item = order.items[index];
    if (files.length !== item.pages + 2) {
      rmSync(itemDir(order.id, index), { recursive: true, force: true });
      return res.status(400).json({ error: `Expected ${item.pages + 2} page images (covers + ${item.pages} pages), got ${files.length}` });
    }
    if (typeof req.body.project === 'string') writeFileSync(path.join(itemDir(order.id, index), 'project.json'), req.body.project);
    item.filesReceived = files.length;
    // The browser already ran the print checks; carrying them over means the
    // admin can see the warnings without the customer's device.
    item.preflight = parsePreflight(req.body.preflight);
    const complete = order.items.every(i => i.filesReceived === i.pages + 2);
    if (complete) order.status = 'received';
    orders.update(order);
    orderEvents.record({
      orderId: order.id,
      type: 'files_received',
      toStatus: complete ? 'received' : null,
      actorType: 'customer',
      actorName: order.customer.name,
      note: `Diary ${index + 1}: ${files.length} page images`,
      data: item.preflight ? { preflight: item.preflight } : null,
    });
    // Queue the print PDFs once every diary has arrived. Generation is
    // asynchronous by design: this response must not wait minutes for it.
    if (complete) {
      enqueueOrder(order);
      // The order is only really placed once its pages are here, so confirm it now.
      sendEmail('order_received', order).then(
        email => orderEvents.record({ orderId: order.id, type: 'email_sent', actorType: 'system', note: email.subject, data: { to: email.to, template: 'order_received', transport: emailTransportName() } }),
        err => {
          const message = err instanceof Error ? err.message : String(err);
          console.error(`[email] ${order.id} order_received failed: ${message}`);
          orderEvents.record({ orderId: order.id, type: 'email_sent', actorType: 'system', note: `Failed to send order_received: ${message}` });
        },
      );
    }
    res.json({ order: publicView(order) });
  });
});

// Online payment is off (see ACCEPTED_PAYMENT_METHODS). A gateway must confirm payments with a
// verified webhook; never let the browser mark an order as paid.

ordersRouter.get('/orders/:id', (req, res) => {
  res.set('Cache-Control', 'no-store');
  const order = ownOrder(req);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json({ order: publicView(order) });
});

export { ValidationError };
