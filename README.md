# theprintmemory

Custom printed travel diaries: customers pick a hand-illustrated destination cover, upload photos, design every page (collages, frames, text, stickers), flip through a live preview and order a printed book.

## Run it

Requires Node 22.5+ (built and tested on Node 24).

```bash
npm install
npm run dev          # web on http://localhost:5173, API on http://localhost:8787
```

Production (one server hosts the site and the API):

```bash
npm run build        # builds web/dist and typechecks the server
npm start            # http://localhost:8787  (set PORT to change)
```

## Customer flow

| Step | Route | What happens |
|---|---|---|
| Browse | `/`, `/templates`, `/templates/:slug` | Landing page, cover shop with region filter & search, product page with pricing |
| Photos | `/create/:id/photos` | Drag-and-drop upload; “Auto-fill my diary” or design manually |
| Design | `/create/:id/design` | Page editor (details below) |
| Preview | `/create/:id/preview` | 3D flip-book of the whole diary |
| Order | `/create/:id/order` | Size, binding, paper, gift box, quantity, print check, add to cart |
| Cart | `/cart` | Quantities, delivery method, promo code, multi-book discount |
| Checkout | `/checkout` | Address, cash on delivery → print files rendered and uploaded with progress |
| Confirmation | `/order/:orderId` | Order status and totals from the API |
| Drafts | `/diaries` | Continue, preview, duplicate or delete saved diaries |

### Editor

- **Photos:** drag onto frames or drop files straight from the desktop.
- **Auto-fill** (“Arrange for me”, “Rebuild all pages”, “Fill empty frames”) only ever changes **pages 2 → last**: the front cover, page 1 (behind the cover) and the back cover are left exactly as they are. It uses only the five layouts below, keeps photos in trip order, and picks how many go on each page from the number and shapes of the photos (landscapes into strips and heroes, portraits into full pages and tall pairs, with a few full-page singles). With fewer photos than pages, the leftover pages get an empty full-page frame and the dialog says how many photos to add.
- **Photo formats:** JPG, PNG, WebP and HEIC. If the browser can’t open HEIC, photos are converted on the customer’s device (`web/src/lib/heic.ts`), one at a time, keeping their date and Display P3 colours (as sRGB).
- **Layouts:** Full page (one photo edge to edge), Hero + 2, Three strips, Polaroid trio and Duo tall. The multi-photo layouts sit on a softly blurred copy of the page's largest photo, so no paper shows anywhere (switchable per page under Paper → Photo background).
- **Frames:** polaroid (with caption), border, rounded, circle, arch, heart, stamp, film, washi tape, pop shadow, plus photo filters.
- **Crop:** zoom and pan inside any frame.
- **Text:** 17 fonts, plus the matching title font on India covers; presets derived from the cover’s palette; double-click to edit on the page.
- **Stickers & shapes:** 22 hand-drawn stickers and 10 shapes, recolourable.
- **Paper:** colours plus grid, dots, notebook and kraft patterns; apply to all pages.
- **Pages:** thumbnail strip, drag to reorder, add two at a time (24–120), duplicate, delete.
- **Quality of life:** undo/redo, autosave, snapping guides, keyboard shortcuts, low-resolution warnings, mobile bottom-sheet layout.

## Project layout

```
shared/        Types, template catalogue and pricing — imported by web AND server
web/           React 19 + TypeScript + Vite
  src/pages/     Storefront pages and the create flow (pages/create/*)
  src/editor/    Konva canvas, panels, inspector, layouts, stickers, auto-fill, print check
  src/store/     Zustand stores: projects (immer undo history, IndexedDB autosave), cart, toasts
  src/lib/       Photo import, image cache, page renderer, preview cache, API client, fonts
  src/styles/    Design tokens and the doodle UI kit
  src/admin/     Staff dashboard at /admin (separate lazy bundle)
  public/covers/ Cover art: -sm.webp (cards), .webp (editor), -print.jpg (2700×3600)
server/        Express 5 + node:sqlite
  src/orders.ts  Quote, create order, page uploads, order lookup
  src/admin/     Admin API: auth & roles, order queries, status machine, print downloads
  src/print/     Print-ready CMYK PDF pipeline: queue, colour conversion, PDF/X writer, prepress checks
  src/email/     Customer email templates and the pluggable transport
covers/        Source generators: 10 country covers (node covers/build.js) 20 India city covers (covers/india), and Malaysia plus wedding & engagement covers (covers/occasions).
               The site art is exported from Figma, so these generators may not match it
```

## Where to change things

| To change… | Edit |
|---|---|
| Prices, sizes, bindings, paper, shipping, bundle tiers, promo codes, currency | `shared/pricing.ts` — the server recomputes every total from this file |
| Templates (name, palette, greeting, fonts) | `shared/catalog.ts`; add art to `web/public/covers/<slug>{-sm.webp,.webp,-print.jpg}`. When replacing existing art, also raise `COVER_ART_VERSION`. A title font that isn’t in the editor’s font list also needs an entry in `COVER_FONTS` (`web/src/lib/fonts.ts`) |
| Collage layouts / stickers | `web/src/editor/layouts.ts`, `web/src/editor/stickers.ts` |
| Brand colours, fonts, UI kit | `web/src/styles/base.css`, `web/src/styles/kit.css` |
| Payment methods | `ACCEPTED_PAYMENT_METHODS` in `shared/pricing.ts` (cash on delivery only). Online payment also needs a gateway with server-side webhook confirmation and a choice in `Checkout.tsx` |
| Order lifecycle, roles and permissions | `shared/admin.ts` — the API and the admin UI both read it |
| Customer emails and courier tracking links | `server/src/email/index.ts` |
| Print output: bleed, ink limit, PDF/X standard, ICC profile | `server/src/print/config.ts` — see [Print-ready PDFs](#print-ready-pdfs) |

## Data & print files

- **Drafts and photos** live in the customer’s browser (IndexedDB): original (up to 4200 px), editing preview (1800 px) and thumbnail per photo. Nothing is uploaded until checkout.
- **Orders** are stored in `server/data/theprintmemory.db` (SQLite). Each diary’s files go to `server/data/orders/<orderId>/item-N/`:
  - `pages/000.jpg` … one JPEG per page, cover first and back cover last, rendered at ~300 dpi for the chosen size (Large: 2481 × 3308 px)
  - `project.json` — the editable design, for reprints or fixes
- Order creation is two-step so large uploads can show progress and be retried: `POST /api/orders` validates and prices the order, then each diary uploads to `POST /api/orders/:id/items/:index/files`. The server checks the page count.

## Print-ready PDFs

When the last diary in an order finishes uploading, the server queues one **print-ready CMYK PDF per diary** — front cover, pages 1…N, back cover — and writes it to `server/data/orders/<orderId>/item-N/print/`. Generation is asynchronous; the upload response never waits for it.

| | |
|---|---|
| Trim size | Medium **150 × 200 mm**, Large **210 × 280 mm** |
| Bleed | 3 mm on every side, mirrored from the edge pixels; `TrimBox`/`BleedBox` set per page |
| Colour | DeviceCMYK, converted with your printer's ICC profile |
| Standard | PDF/X-4 (or PDF/X-1a:2001) with the profile embedded as the OutputIntent |
| Code | `server/src/print/` — `build.ts` assembles, `color.ts` converts, `writer.ts` emits the PDF, `verify.ts` checks it |

**An ICC profile is required.** Browsers only produce sRGB, so the conversion happens on the server, and without a destination profile it would not be colour managed — the job fails with that message rather than sending unmanaged colour to the press. Put the profile your printer supplies somewhere readable and point at it:

```bash
PRINT_ICC_PROFILE=/srv/profiles/ISOcoated_v2_eci.icc
PRINT_ICC_PROFILE_NAME="ISO Coated v2 (ECI)"
```

Every job runs eight automated prepress checks (page count and order, page boxes to ±0.1 mm, no RGB images, ≥300 ppi at final size, total ink coverage, embedded OutputIntent, PDF/X declaration) and is only marked `ready` if the blocking ones pass. Failures retry three times with backoff and keep the reason in `print_files.error`.

```bash
npm run print:pdf    -w server -- TPM-XXXXXXXX      # rebuild an order's PDFs, with the report
npm run print:pdf    -w server -- TPM-XXXXXXXX 1 --dry-run
npm run print:sample -w server -- --size large --pages 24 --keep
```

`print:sample` builds a synthetic diary — neon covers, small near-black text, very dark pages — which is the quickest way to check a new profile or a changed bleed before pointing it at real orders.

### Settings

Defaults live in `server/src/print/config.ts`, are overridden by `server/data/print.config.json`, and then by environment variables. The ones marked *confirm* below are sensible defaults that **your printer has to sign off before launch**:

| Setting | Env | Default | |
|---|---|---|---|
| Bleed | `PRINT_BLEED_MM` | `3` | *confirm* |
| Minimum resolution | `PRINT_MIN_PPI` | `300` | |
| Ink limit | `PRINT_MAX_INK_PCT` | `300` | *confirm* — measured at the 99.9th percentile |
| Enforce ink limit | `PRINT_ENFORCE_INK_LIMIT` | `1` | off makes it advisory |
| Standard | `PRINT_PDFX_STANDARD` | `PDF/X-4` | *confirm* — or `PDF/X-1a:2001`, `none` |
| Crop marks | `PRINT_CROP_MARKS` | `0` | *confirm* — the page boxes already carry the trim |
| JPEG quality | `PRINT_JPEG_QUALITY` | `95` | |
| Retries | `PRINT_MAX_ATTEMPTS` | `3` | |

If the ink check fails, the destination profile is wrong for that paper — that is a conversation with the printer, not something to fix per pixel.

### Known limits

Phase 1 converts the JPEGs the browser already uploads, so: page text is raster at 300 ppi rather than vector (near-black text separates as a four-colour black, not 100% K), pages are compressed twice, and the bleed is mirrored rather than real artwork. Cover-wrap output (`coverMode: "split"`) is not built — it needs the printer's spine-width formula. See issue #1 for the phase 2 and 3 plans.

## Customer accounts

Designing a diary and placing an order need an account: **Start my diary** (and opening any draft) shows the log-in / sign-up popup first, and the API refuses orders, page uploads and order views from anyone but the account that placed the order. Customers log in with Google, or with email and password; sessions last 30 days. `/account` lists their orders with progress and tracking links, and holds their name, phone, delivery address and password.

- **Email verification:** signing up emails a 6-digit code; the account is only created once it is entered. Accounts made before codes existed confirm their email once, at their next log-in.
- **Forgot password:** “Forgot password?” emails a 6-digit code, then the customer picks a new password. Every other device is signed out.
- Codes last 10 minutes, allow 5 tries, and only their hash is stored. A new code can be requested once a minute, at most 6 an hour per address.
- **Delivery address:** “Use my current location” fills the address from the browser's location (Google geocoding with `GOOGLE_MAPS_API_KEY`, otherwise OpenStreetMap); a 6-digit PIN code fills the city and state from India Post's directory; state, city and country fields suggest values as you type.

Orders are tied to the account that was logged in when they were placed, never matched by email. Drafts and photos still live only in the browser they were made in.

### Email (Gmail app password)

Codes and order emails go out over SMTP once `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS` are set (see `.env.example`). With Gmail: turn on 2-Step Verification for the sending account, create an app password at https://myaccount.google.com/apppasswords and paste it as `SMTP_PASS`. Until then every email is written to `server/data/emails/` instead, and the admin overview warns that customers are not receiving mail.

### Google sign-in

1. In [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create an **OAuth client ID** of type *Web application*.
2. Under **Authorized JavaScript origins**, add every address the site is opened on, for example `http://localhost:5173` and your live domain. No redirect URI is needed.
3. Put the ID in `.env` at the project root (or your host's environment settings), then restart the server:

```bash
GOOGLE_CLIENT_ID=1234567890-abc.apps.googleusercontent.com
```

Until it is set, the popup shows a placeholder button in development and no Google button in production. The first time someone uses Google on an email that already has a password account, the two are joined. A verified account keeps its password; an old unverified one loses it, because nobody proved who owned that address.

## Admin dashboard

`/admin` is the internal dashboard: incoming orders, each diary's pages, production status, shipping, notes and exports. It is a separate lazy-loaded bundle, is never linked from the storefront, and marks itself `noindex`.

Create the first account, then sign in:

```bash
npm run admin:user -w server -- --email you@example.com --name "Your Name" --role owner
npm run admin:user -w server -- --list
```

The password can be passed with `--password`, piped on stdin, or left out and generated for you. Running the command again for an existing email resets that password.

### Roles

Enforced server-side on every endpoint — the UI hiding a button is a courtesy, not the control.

| | Owner | Operations | Support |
|---|:-:|:-:|:-:|
| View dashboard, orders, customers | ✅ | ✅ | ✅ |
| Notes, tags, resend emails | ✅ | ✅ | ✅ |
| Edit shipping address (before dispatch) | ✅ | ✅ | ✅ |
| Change fulfilment status | ✅ | ✅ | ❌ |
| Enter tracking, mark shipped | ✅ | ✅ | ❌ |
| Download print files and page images | ✅ | ✅ | ❌ |
| Cancel order | ✅ | ✅ | ❌ |
| Refunds, pricing, team | ✅ | ❌ | ❌ |

Sessions are httpOnly + `SameSite=Strict` cookies with a 12-hour idle timeout, refreshed on each request. An account locks for 15 minutes after 5 failed sign-ins, and there is a per-IP throttle on top. Passwords are hashed with scrypt (`node:crypto`) — see the note in `server/src/admin/auth.ts` for why, not argon2id.

### Order lifecycle

```
awaiting_files → received → ready_to_print → printing → binding
    → quality_check → packed → shipped → delivered

on_hold     from any pre-shipped state, reason required, resumes where it paused
cancelled   before printing; after printing, owner only. Reason required
returned    from shipped or delivered. Reason required
```

The machine lives in `shared/admin.ts` and is the single source of truth: the API rejects anything else with a 409, and the UI reads the same table to decide which button to show. Two rules worth knowing — nothing reaches `ready_to_print` until payment is settled (or COD confirmed), and `shipped` requires a carrier and tracking number. Every change writes an `order_events` row with the actor, and so does every view of unmasked personal data, every print-file download and every CSV export.

### What's here

- **Overview** — KPI cards against the previous period, a "needs attention" queue for each thing that can go wrong (incomplete uploads, stale payments, print-check warnings, failed PDFs, SLA and ship-by breaches), orders/revenue per day, status funnel, product mix and an activity feed. Each queue count links to the filtered list that produced it.
- **Orders** — filters, search (order ID, name, email, phone, PIN code), sort, saved views, server-side pagination, and CSV export of whatever is filtered. Every filter is in the URL, so a view can be pasted to someone else.
- **Order detail** — status stepper and the next valid action, customer and delivery with an editable address, per-diary print files with the prepress report and a Regenerate button, a zoomable gallery of every page in book order, the customer's print-check warnings, totals, shipping, notes, tags and the full activity timeline.

### Emails

Emails go out by SMTP (see [Email (Gmail app password)](#email-gmail-app-password)); without SMTP settings they are written to `server/data/emails/`. Every send, or failure, is logged as an `email_sent` event on the order.

- **Order received** — sent automatically once all of an order's pages have uploaded.
- **On its way** — sent when the order is marked shipped, with the carrier, tracking number and tracking link; sent again (optionally) when tracking details are corrected.
- **Delivered / cancelled** — sent on those status changes. Any of them can be resent from the order page.

### Shipping, COD and print files

- **Mark shipped** asks for the courier (Delhivery, Blue Dart, Ekart, Shiprocket, DTDC, India Post, Xpressbees, Shadowfax, or any name typed in) and the AWB, previews the customer's tracking link, and emails them. **Edit tracking** fixes a mistyped number afterwards.
- **Mark COD collected** records the cash once the order has shipped.
- An order can't move to **Ready to print** until every diary's CMYK PDF is ready. A failed PDF shows its reason (for example a missing ICC profile or the ink limit); fix it and press **Regenerate**. Jobs that failed only because no ICC profile was set up retry by themselves once one is.
- The overview warns about anything still unconfigured: email, ICC profile, Google sign-in.

Tracking links for Delhivery, Blue Dart, Ekart and Shiprocket are built in; add or change others with `COURIER_TRACKING_URLS`, a JSON object of carrier to URL template (`{awb}` = tracking number).

### Not in this phase

Production kanban and batching, job sheets, reprints, the customers section, payments and refunds (they need the gateway first), reports, and the pricing, promo-code and catalogue editors. See issue #2 for phases 2 and 3.

## Before going live

- Orders are cash on delivery only. Before accepting online payments, connect a gateway (e.g. Razorpay or Stripe) with webhook verification.
- Fill in the settings in `.env.example` (on the server: `/etc/theprintmemory.env`), above all SMTP, `GOOGLE_CLIENT_ID` and `PRINT_ICC_PROFILE`; the admin overview lists anything missing.
- Have the printer sign off the output spec (ICC profile, bleed, ink limit, PDF/X flavour) and approve a physical test print of a Medium and a Large diary.
- Customer accounts / cloud drafts if people should continue on another device.
- Replace the example promo code, contact email and brand name placeholders.
- Put `server/data` on persistent storage and back it up.
- Test HEIC uploads on a real iPhone (from both Photos and Files), and on Android and Windows. The converter, `heic-to`, is LGPL-3.0 and decodes HEVC, so check the licence terms and whether patent licensing applies.

## Hosting

The live site is https://theprintmemory.com (www.theprintmemory.com and
theprintmemory.akkki.tech redirect to it), on one EC2 server in Mumbai (ap-south-1)
behind nginx with a Let's Encrypt certificate that renews itself. DNS: an A record
for `@` at GoDaddy, pointing at the server's Elastic IP 13.203.4.33.

- **Automatic:** every push to `main` runs `.github/workflows/deploy.yml`. It builds
  the site and, if that works, deploys it with `deploy/deploy.sh`, then checks the
  live site responds. Watch it under the repository's Actions tab.
- **By hand:** `deploy/deploy.sh` ships the current commit using your SSH key
  (`~/.ssh/theprintmemory-key.pem`). Only committed code is sent.
- **Settings** — every variable is listed and explained in `.env.example`. Locally they
  go in `.env`; on the server in `/etc/theprintmemory.env`, then
  `sudo systemctl restart theprintmemory`. The ICC profile file must sit where the
  service can read it, e.g. `/var/lib/theprintmemory/profiles/`.
- **New server:** the first deploy serves plain HTTP; then run
  `sudo certbot certonly --nginx --cert-name theprintmemory.com -d theprintmemory.com -d www.theprintmemory.com -d theprintmemory.akkki.tech`
  and deploy again to switch to `deploy/nginx/site.conf`.
- **Data** (accounts, orders, uploaded pages) is in `/var/lib/theprintmemory` on the
  server. Deploys never touch it; the previous release is kept in
  `/srv/theprintmemory/app.prev`.
