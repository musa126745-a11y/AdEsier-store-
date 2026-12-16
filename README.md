# ADesire Edition - Sports Hub & Snooker House

A 3D motion sports e-commerce storefront with WhatsApp ordering and a hidden,
password-protected control panel. Built with Next.js (App Router), React, Tailwind CSS,
React Three Fiber (Three.js), Framer Motion and SQLite. No paid services are required.

> Keep this README private. It contains the location of the hidden control panel.

---

## 1. What you get

| Area | Included |
|---|---|
| Storefront | Dark stadium theme, ADesire logo, 3D hero with floating tape ball & snooker balls, neon feature badges, promo banners |
| Catalog | Category chips, search, sorting, Retail / Wholesale price switch, sale prices, sizes/variants, 3D hover-tilt cards |
| Cart | Slide-out cart drawer, quantity controls, stored in the visitor's browser (no accounts) |
| Checkout | Collects only name, phone, city and address, then opens **WhatsApp** with a formatted order (items, quantities, prices, delivery, total in Rs.) |
| Control panel | Hidden URL `/adesire-vault-9x7`, password checked on the server, HTTP-only signed session cookie |
| Editable content | Products, categories, hero headlines, feature badges, promo banners, store settings (WhatsApp number, phones, currency, delivery charges) |
| Live updates | Every save goes to the database and appears on the storefront on the next page load (open pages refresh every 45 seconds) |

---

## 2. Requirements

- **Node.js 20.9 or newer** (Node 22 LTS recommended). Download from https://nodejs.org
- npm (installed with Node.js)
- A computer or server that stays on while the store is open to customers (see section 9)

Check your versions:

```bash
node -v
npm -v
```

---

## 3. Quick start (step by step)

1. **Unzip** the project, e.g. to `Desktop/adesire-store`.
2. **Open a terminal in that folder** (Windows: right-click inside the folder > *Open in Terminal*; Mac: right-click folder > *New Terminal at Folder*).
3. **Install packages** (one time, takes a few minutes):
   ```bash
   npm install
   ```
4. **Create your secret settings file**:
   ```bash
   npm run setup-env
   ```
   This creates `.env.local` with a random session secret.
5. **Set your admin password**: open `.env.local` in any text editor and set:
   ```
   ADMIN_PASSWORD=YourStrongPasswordHere
   ```
   Use 16+ characters with letters, numbers and symbols. Never share it.
6. **Build the site**:
   ```bash
   npm run build
   ```
7. **Start the site**:
   ```bash
   npm start
   ```
8. Open **http://localhost:3000** in your browser to see the store.
9. Open **http://localhost:3000/adesire-vault-9x7** to sign in to the control panel.

For development with auto-reload, use `npm run dev` instead of steps 6-7.

**Windows note:** if `npm install` fails while building `better-sqlite3`, install the
current Node.js LTS release, then re-run `npm install`. If it still fails, install
"Desktop development with C++" from Visual Studio Build Tools and try again.

---

## 4. Control panel (hidden admin)

- **Address:** `/adesire-vault-9x7` (not linked anywhere on the public site).
- **Sign in** with the `ADMIN_PASSWORD` from `.env.local`.
- **Sessions last 8 hours.** Pressing **Sign out** signs out every device.
- Too many wrong passwords from one address locks sign-in for 15 minutes.

### What you can manage

| Tab | What it controls |
|---|---|
| Products | Title, description, specs, retail / sale / wholesale prices, sizes/variants, image (upload or link), 3D featured, in stock, visible, sort order |
| Categories | Category names and order. Hiding or deleting a category keeps its products (they show under All Products) |
| Hero Text | Eyebrow text, main headline, supporting text, button label. The first visible item (lowest sort order) is shown |
| Feature Badges | Neon badges around the 3D hero (e.g. `SIZE: 72mm`) and their colour |
| Promo Banners | Banner title, text, image, button label and link (`#shop`, `#wholesale` or a full `https://` link) |
| Store Settings | Store name, subtitle, tagline, location, primary and secondary phones, WhatsApp ordering number, currency symbol, delivery charge, free-delivery threshold (0 = off) |

Starter content (sample products, prices, delivery charge of **Rs. 200**) is added once when the
database is created. Edit or delete it freely. Deleted starter items do not come back.

---

## 5. Environment variables (`.env.local`)

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_PASSWORD` | Yes | Password for the control panel. Server-side only, never sent to visitors |
| `SESSION_SECRET` | Recommended | Signs the admin cookie. Created by `npm run setup-env` |
| `NEXT_PUBLIC_SITE_URL` | Optional | Your public domain, used for link previews |
| `DATABASE_PATH` | Optional | Location of the database file (default `data/adesire.db`) |
| `COOKIE_SECURE` | Optional | Set to `false` only when testing over plain `http://` on a LAN address |

Never commit `.env.local` to GitHub. The `.gitignore` already excludes it.

---

## 6. How WhatsApp ordering works

1. The visitor adds products and fills in name, phone, city and delivery address.
2. Pressing **Order on WhatsApp** opens `https://wa.me/<WhatsApp number>?text=...` with a message such as:

```
*New order - ADesire*
Price type: Retail

*Items*
1. ADesire Premium Tape Ball (72mm)
    1 x Rs. 390 = Rs. 390

Subtotal: Rs. 390
Delivery: Rs. 200
*Total: Rs. 590*

*Customer details*
Name: ...
Phone: 03XXXXXXXXX
City: ...
Address: ...
```

- The number comes from **Store Settings > WhatsApp ordering number** (default `923482084180`).
- **Orders are not stored on the server.** Customer details exist only in the WhatsApp chat. This is deliberate: it keeps customer data private and needs no payment system.
- No online payment is taken. Payment and delivery are agreed on WhatsApp.

### Pricing rules
- **Retail price** = sale price if one is set, otherwise the retail price.
- **Wholesale price** = wholesale price if set, otherwise the retail price.
- Visitors switch between Retail and Wholesale in the shop or cart. Cart totals update instantly.
- Delivery = the delivery charge, or free when the subtotal reaches the free-delivery threshold.

---

## 7. Product images

- Use **Upload image** in the product editor (JPG, PNG or WEBP, up to 3 MB), or paste an `https://` image link.
- Uploaded images are stored in `data/uploads/` on the machine running the site.
- The sample images in `public/images/` came from your reference poster. Replace them with your own product photos.

---

## 8. Backups (important)

All store data lives in two places. Copy both regularly:

- `data/adesire.db` (products, categories, banners, settings)
- `data/uploads/` (uploaded product images)

Stop the site (or copy when the store is quiet) and copy the `data` folder to a safe place.

---

## 9. Going live

**Do not host this on a serverless platform** such as Vercel, Netlify or Cloudflare Pages.
Their file systems reset, which would erase your SQLite database and uploaded images.

Practical free or low-cost options that keep data safe:

1. **Your own always-on computer + Cloudflare Tunnel (free HTTPS).** Run `npm start` on the
   computer, then use Cloudflare Tunnel to publish it on your domain. Keep the computer on and online.
2. **A free-tier virtual server** (for example Oracle Cloud "Always Free" VM) running Node.js. Use
   `pm2` (free) to keep the app running, and Caddy or Nginx with a free Let's Encrypt certificate for HTTPS.
   Free-tier terms change, so check the provider's current limits before relying on them.

Checklist before launch:
- [ ] `ADMIN_PASSWORD` is long and unique
- [ ] `SESSION_SECRET` is set (from `npm run setup-env`)
- [ ] Site is served over **HTTPS** (keep `COOKIE_SECURE` at its default)
- [ ] `NEXT_PUBLIC_SITE_URL` set to your domain
- [ ] Delivery charge and free-delivery threshold confirmed (Rs. 200 is a placeholder)
- [ ] Sample products replaced with your real products and prices
- [ ] WhatsApp ordering number tested with a real order
- [ ] Backup of the `data` folder scheduled

---

## 10. Security notes

- The password is compared on the server using a constant-time check. It is never sent to the browser.
- The admin cookie is HTTP-only, `SameSite=Strict`, signed with HMAC-SHA256 and expires after 8 hours.
- Signing out rotates a server-side session key, so copied cookies stop working immediately.
- Every admin write is validated on the server (types, lengths, price rules, link safety) and cross-site requests are rejected.
- Uploads are checked by their real file signature (JPG/PNG/WEBP only, max 3 MB) and stored under random names.
- Security headers are set (frame denial, nosniff, referrer policy). The control panel is marked `noindex`.
- Limitation: the login lockout is kept in memory, so it resets when the server restarts. It works per running server process.

---

## 11. Known limitations

- The 3D hero needs WebGL. Devices without it automatically show a static image instead.
- SQLite suits one server. It is not designed for several servers writing to the same database at once.
- There is one admin password (no separate staff accounts), as specified.
- No online payment, no order history, no stock deduction on orders. Stock is managed manually via the "In stock" switch.
- The product and banner images in `public/images/` are taken from your reference poster and are placeholders.

---

## 12. Project structure

```
src/
  app/
    page.js                    storefront (server-rendered from the database)
    adesire-vault-9x7/page.js  hidden control panel entry (server-side session check)
    api/catalog/route.js       public read-only catalog
    api/admin/...              login, logout, settings, upload, generic CRUD (auth required)
    uploads/[file]/route.js    serves uploaded product images
  components/
    storefront/                navbar, 3D hero, catalog, cart drawer, checkout, contact, footer
    admin/                     control panel UI driven by entities.js
  lib/
    db.js                      SQLite connection + schema
    seed.js                    one-time starter content and default settings
    store.js                   CRUD, validation rules, catalog reader
    auth.js                    password check, signed sessions, session revocation
    validation.js              shared server-side validators
    pricing.js                 retail / wholesale / delivery rules
    whatsapp.js                order message and wa.me link builder
data/                          created automatically (database + uploads)
public/                        logo, placeholder and sample images
scripts/generate-secret.mjs    creates .env.local with a session secret
```

---

## 13. What was tested

- Production build (`npm run build`) completes with no errors.
- 65 automated API and security checks passed on a fresh database: sign-in and lockout, cookie flags,
  protected routes, cross-site blocking, validation messages, product/category/hero/badge/banner/settings
  create-update-delete with live reflection on the public catalog, uploads (valid and malicious), path traversal, and session revocation.
- Browser checks in Chromium: 3D hero renders, no horizontal scrolling at phone width (390px), cart
  to WhatsApp message content, and an admin price change appearing on the live storefront with no console errors.
- **Not tested here:** real phones and iPhone Safari, Firefox, the WhatsApp app itself, and a public HTTPS deployment.
  Please test a real order on your own phone before launch.
