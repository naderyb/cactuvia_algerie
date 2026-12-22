
# Cactuvia

Cactuvia is a French-language storefront and order-management website for an
Algerian natural cosmetics brand. Customers can browse skincare and haircare
products, keep a cart in their browser, and place cash-on-delivery orders.
Staff use a private admin area to manage products, stock, orders, and delivery
prices by wilaya.

The application is configured for Algeria: the interface uses French
(`fr-DZ`), prices are represented in Algerian dinars (DA/DZD), local mobile
numbers are validated, and delivery settings cover 69 wilayas.

> **Before production:** some prices and delivery rates are provisional, and
> the legal pages contain draft text and placeholders. Complete the
> [production checklist](#production-readiness-checklist) before launch.

## What the site does

### Public storefront

- Presents Cactuvia’s brand story, philosophy, values, product ranges, and
  selected products on the home page.
- Shows the product catalogue at `/boutique` and filters it by range at
  `/boutique/<range-slug>`.
- Provides product detail pages with descriptions, active ingredients,
  benefits, use instructions, ingredients, precautions, storage information,
  specifications, images, stock state, and related products.
- Lets customers add available products to a browser-persisted cart, adjust
  quantities, and review the subtotal.
- Provides a three-step checkout: delivery information, order review and
  consent, then confirmation with a printable order receipt.
- Supports delivery to the customer’s home or to a courier office when that
  mode is enabled for their wilaya.
- Publishes legal-information routes for legal notices, terms of sale, and
  personal-data information.

### Private administration

The admin area is under `/admin` and requires an authenticated staff account.
It provides:

- A dashboard with counts for new orders, products, low-stock products, and
  product ranges.
- An order list with status filters, pagination, and search by customer name,
  telephone number, or reference.
- Order details and valid status transitions:
  `Nouvelle → Confirmée → Expédiée → Livrée`, with cancellation and return
  paths where allowed.
- Product creation and editing, publication controls, image uploads, and
  stock adjustments.
- Delivery-price editing for home delivery and courier-office delivery across
  the 69 wilayas.

All admin pages and server actions must perform their own session check.
Public account registration is disabled. User accounts are provisioned by the
local account-management script; only users with the `admin` role can delete
products.

## Main customer flow

1. **Browse.** The home page and catalogue read published products and product
   ranges from PostgreSQL.
2. **Add to cart.** Product cards and detail pages add product data and a
   quantity to the cart. The cart is persisted in browser `localStorage` under
   `cactuvia:cart:v2`; it contains product/cart data, not delivery details or
   other checkout personal information.
3. **Enter delivery details.** The customer provides their name, Algerian
   mobile number, wilaya, commune, delivery mode, and—when home delivery is
   selected—an address. A delivery note is optional.
4. **Review and consent.** The customer reviews the order and delivery cost,
   accepts the terms of sale, and consents to the use of the information needed
   to prepare and deliver the order.
5. **Confirm.** The server validates the submitted values, reads current prices,
   stock, and delivery rates from the database, and creates the order and its
   item snapshots in a database transaction.
6. **Receive a receipt.** The confirmation page shows a unique order reference
   and a printable receipt. Payment is currently cash on delivery; there is no
   online card-payment integration in this codebase.

The cart’s displayed price and stock are not trusted as authoritative.
Checkout recalculates the total on the server. If prices or stock changed, the
order is refused and the cart can be synchronized with current product data.
An idempotency key prevents duplicate order creation on retries, and order
creation is limited to three orders per telephone number per hour.

Cancelling an order before shipment restores its item quantities to stock.
Returned orders are not automatically restocked; staff are instructed to
inspect items and adjust inventory manually.

## Technology stack

| Area | Technology |
|---|---|
| Application framework | Next.js 16 App Router |
| Language | TypeScript, strict compiler settings |
| UI | React 19, server components by default, client components for interactive UI |
| Styling | Tailwind CSS 4 through `@tailwindcss/postcss`, plus project CSS |
| Database | PostgreSQL |
| SQL access and schema | Drizzle ORM and `postgres` (postgres.js driver) |
| Validation | Zod |
| Admin authentication | Better Auth with the Drizzle adapter |
| Image processing | Sharp; uploaded images are re-encoded as WebP |
| Package manager | npm (`package-lock.json` is present) |

The application uses Next.js pages, layouts, route handlers, and server actions.
Most pages and data access run on the server. Client-side code is limited to
interactive features such as the cart, checkout steps, login form, and admin
forms.

## Routes

### Customer-facing routes

| Route | Purpose |
|---|---|
| `/` | Brand home page, ranges, selected products, and brand information |
| `/boutique` | All published products |
| `/boutique/<range-slug>` | Products in one range |
| `/produits/<product-slug>` | Product detail page |
| `/commande` | Checkout and post-order receipt |
| `/mentions-legales` | Legal notices |
| `/cgv` | Terms and conditions of sale |
| `/confidentialite` | Personal-data information |

The three legal paths are generated from `src/data/legal.ts`. The dynamic
`[legal]` segment is restricted to the keys defined there.

### Admin and service routes

| Route | Purpose |
|---|---|
| `/admin/login` | Staff sign-in |
| `/admin` | Admin dashboard |
| `/admin/commandes` | Order list, search, filters, and pagination |
| `/admin/commandes/<id>` | Order details and status actions |
| `/admin/produits` | Product list and quick stock changes |
| `/admin/produits/nouveau` | Create a product |
| `/admin/produits/<id>` | Edit a product |
| `/admin/livraison` | Delivery-rate administration |
| `/api/auth/[...all]` | Better Auth HTTP handlers |
| `/media/<filename>` | Serves uploaded WebP images |
| `/robots.txt` | Search-engine crawling policy |
| `/sitemap.xml` | Sitemap generated from published database content |

## Architecture and data flow

```mermaid
flowchart LR
  Browser["Customer or staff browser"]
  UI["Next.js App Router\npages and layouts"]
  Actions["Server actions\nand route handlers"]
  Auth["Better Auth"]
  ORM["Drizzle ORM"]
  DB[("PostgreSQL")]
  Cart["Browser localStorage\ncart only"]
  Upload["uploads/ on server disk"]
  Media["/media/<file> route"]

  Browser --> UI
  Browser <--> Cart
  UI --> Actions
  Actions --> ORM
  ORM <--> DB
  Actions --> Auth
  Auth <--> DB
  Actions --> Upload
  Browser --> Media
  Media --> Upload
```

### Database tables

The application tables are declared in `src/db/schema.ts`. Better Auth tables
are declared in `src/db/auth-schema.ts`.

| Table | What it stores |
|---|---|
| `gammes` | Product-range slug, title, display order, text, and image |
| `products` | Product text/specifications, price, stock, publication and selection flags, badges, and images |
| `delivery_rates` | Home and courier-office prices for each wilaya; `NULL` means a delivery mode is unavailable |
| `orders` | Order reference, status, customer/delivery details, totals, consent timestamp, terms version, and idempotency key |
| `order_items` | Product name, price, capacity, and quantity snapshots for each order line |
| `user`, `session`, `account`, `verification`, `rate_limit` | Better Auth users, sessions, credentials, verification, and rate-limit records |

Order-item snapshots preserve what was ordered even if the corresponding
product is later edited or deleted. Prices and stock are integers and are
handled as whole Algerian dinars.

### Product and image data

- Public catalogue queries include only products marked as published.
- Product ranges are read from the database. The seed data starts from the
  range copy in `src/data/brand.ts`.
- Seeded catalogue imagery lives under `public/images/` and is served as static
  assets.
- Images uploaded through the admin are written to the server’s `uploads/`
  directory. Sharp accepts JPEG, PNG, or WebP input, enforces a 4 MiB upload
  limit and a pixel limit, resizes to fit within 1600 × 1600, strips metadata
  through re-encoding, and saves WebP.
- Uploaded files are served through `/media/<filename>`, which accepts only
  generated WebP-style filenames.

Because uploaded files are stored on local disk, production hosting must
provide persistent storage and make that storage available to every instance
that needs to serve the uploads. An ephemeral filesystem can lose uploaded
images on redeploy.

## Repository map

```text
src/
  app/
    (frontend)/              Public storefront, catalogue, product, checkout, legal
    (admin)/                 Login and private admin panel
    api/auth/[...all]/       Better Auth route handler
    media/[file]/            Uploaded-image delivery
    robots.ts                robots.txt policy
    sitemap.ts               Dynamic sitemap
  components/                Shared site, cart, checkout, receipt, and admin UI
    admin/
  data/                      Brand copy, legal drafts, wilayas, and config
  db/                        Drizzle database client and schema
  lib/                       Cart, catalog, orders, auth, formatting, uploads
public/
  brand/                     Logos and wordmarks
  images/                    Static site and product images
scripts/                     Local seed and admin-user scripts (see repository note)
drizzle/                     Database migration files (see repository note)
uploads/                     Runtime image uploads; not a source directory
```

The route groups `(frontend)` and `(admin)` organize layouts without adding
those group names to the public URLs.

## Requirements

- Node.js **20.9.0 or newer** (the installed Next.js version declares this
  minimum).
- npm.
- A PostgreSQL database reachable from the application.
- A persistent writable directory for `uploads/` in environments where staff
  upload images.

## Local setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create `.env.local` in the project root. Keep real values local; the file is
   ignored by Git.

   ```dotenv
   DATABASE_URL=postgres://USER:PASSWORD@localhost:5432/cactuvia
   BETTER_AUTH_SECRET=replace-with-a-long-random-secret
   BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ALLOW_INDEXING=false
   ```

   - `DATABASE_URL` is required by the database client.
   - `BETTER_AUTH_SECRET` should be a strong, private random secret.
   - `BETTER_AUTH_URL` is the canonical base URL for Better Auth.
   - `NEXT_PUBLIC_SITE_URL` is optional in the app; it is used for metadata,
     sitemap, and robots URLs. The code falls back to the production domain.
   - `ALLOW_INDEXING` defaults to off. Set it to the literal string `true` only
     when the site is ready to be indexed.

3. Apply the database migrations:

   ```sh
   npx drizzle-kit migrate
   ```

   The Drizzle configuration loads `.env.local`. `npm run db:generate` creates
   a new migration from schema changes; it does not apply the migration.

4. Seed the initial catalogue and delivery rates:

   ```sh
   npm run seed
   npm run seed:delivery
   ```

   The catalogue seed imports `src/data/products.json`, creates initial ranges
   from `src/data/brand.ts`, and skips conflicting existing records. Delivery
   seed values are explicitly provisional; review and replace them in the
   admin before accepting real orders.

5. Create or update an admin account. Set these temporary variables in
   `.env.local` before running the script:

   ```dotenv
   USER_EMAIL=admin@example.test
   USER_PASSWORD=replace-with-a-password-of-at-least-12-characters
   USER_ROLE=admin
   USER_NAME=Site Administrator
   ```

   Then run:

   ```sh
   npm run user
   ```

   `USER_ROLE` must be `admin` or `gestionnaire`; the password must contain at
   least 12 characters. For an existing account, this script changes its
   password and role and deletes its active sessions. Remove or replace the
   temporary password value after provisioning.

6. Start the development server:

   ```sh
   npm run dev
   ```

   Open `http://localhost:3000`. The admin login is at
   `http://localhost:3000/admin/login`.

The database must be available for database-backed pages and operations.
Product and range routes use `generateStaticParams`, and the sitemap queries
catalogue data; configure the database before building or running those
features.

## Available npm scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js in development mode with Turbopack |
| `npm run build` | Create a production build |
| `npm run start` | Serve a previously created production build |
| `npm run typecheck` | Run TypeScript with `tsc --noEmit` |
| `npm run db:generate` | Generate a Drizzle migration from schema changes |
| `npm run seed` | Import the initial ranges and product catalogue |
| `npm run seed:delivery` | Insert default delivery rates |
| `npm run user` | Create or update a staff account |
| `npm run lint` | **Currently broken:** invokes `next lint`, which the installed Next.js CLI interprets as a project path |

There is currently no `test` script or configured automated test runner in
`package.json`. `npm run typecheck` is the available static validation command.
The lint script should be updated to invoke a configured linter before being
used as a CI quality gate.

## Orders, pricing, and delivery behavior

- Checkout accepts Algerian mobile numbers in the `05`, `06`, or `07` ranges;
  whitespace is removed before server-side validation.
- The server uses the requested wilaya and delivery mode to read the current
  delivery price. A `NULL` rate means the mode is not offered for that wilaya.
- The server loads current published products and prices, verifies stock,
  computes item and delivery totals, and checks the submitted expected total.
- Stock decrement, order insertion, and item snapshot insertion occur in one
  transaction. Insufficient stock or a changed total aborts the transaction.
- A reference is generated in the `CV-XXXXXXXX` format.
- The idempotency key makes a repeated submission return the existing order
  rather than creating a duplicate.
- Order states and allowed transitions are defined in
  `src/lib/order-status.ts`; admin actions enforce those transitions.

There is no online payment provider, shipment tracking integration, customer
account area, or automated customer email in the current implementation.

## Authentication and security notes

- Better Auth handles staff email/password sign-in and stores sessions and
  account data in PostgreSQL.
- Public sign-up is disabled. The account provisioning script is the supported
  way to create staff users.
- Passwords must be at least 12 characters. Sign-in is rate-limited to five
  requests per minute, with rate-limit state stored in the database.
- Admin routes and server actions call `requireUser`; selected destructive
  actions require the `admin` role.
- Database queries use Drizzle’s parameterized query APIs.
- Order submission trusts neither client-side prices nor stock values.
- Uploaded images are validated and re-encoded rather than served in their
  original uploaded format.
- The product page escapes `<` in serialized JSON-LD to prevent stored product
  text from terminating its script element.
- `next.config.ts` configures a Content Security Policy and several browser
  security headers. The current policy allows inline scripts/styles for
  framework compatibility; the source itself notes that a nonce-based policy
  would be preferable before launch. HSTS is sent only in production.

### Data and privacy

The checkout collects the information needed to prepare and deliver an order:
name, telephone, wilaya, commune, address when applicable, and an optional
delivery note. Consent and the accepted terms version are recorded with the
order. Cart persistence is local to the browser and does not include those
checkout details.

The legal content is a draft and still contains bracketed placeholders. The
privacy wording and any hosting or third-party processing details must be
reviewed against the actual deployment and applicable legal requirements.

## SEO and content switches

Project-wide switches are in `src/data/config.ts`:

- `ALLOW_INDEXING` is controlled by the environment and is false unless
  `ALLOW_INDEXING=true`. When disabled, the site asks crawlers not to index it.
- `LEGAL_IS_DRAFT` is currently `true`; legal pages show a draft warning and
  are marked `noindex`.
- `PRICES_ARE_PLACEHOLDERS` is currently `true`; price and stock offer data is
  omitted from product JSON-LD.
- `CGV_VERSION` is stored with each order so the accepted terms version can be
  identified later.

The public layout defines French metadata, Open Graph defaults, site branding,
and a self-hosted-at-build-time Josefin Sans font. The sitemap includes the
home page, catalogue, each range, and each published product.

## Production-readiness checklist

Before deploying for real customers:

- Replace all provisional delivery prices with the courier’s agreed rates.
- Confirm each product’s published price, stock, descriptions, ingredients,
  precautions, and images.
- Fill in every bracketed legal placeholder in `src/data/legal.ts` and have the
  legal text reviewed by qualified counsel.
- Change `LEGAL_IS_DRAFT` only after review and completion.
- Change `CGV_VERSION` whenever the terms of sale are updated.
- Review `PRICES_ARE_PLACEHOLDERS` before enabling offers in structured data.
- Set a strong `BETTER_AUTH_SECRET`, correct production auth/site URLs, and
  `ALLOW_INDEXING=true` only when public launch is intended.
- Provision backups for PostgreSQL and persistent storage for `uploads/`.
- Review the Content Security Policy and deployment-specific cookie, HTTPS,
  data-retention, and privacy requirements.
- Ensure database migrations, the Drizzle configuration, and setup scripts are
  available in the deployment workflow.

## Current repository caveat

In the current working tree, `.gitignore` excludes `scripts/`, `drizzle/`, and
`drizzle.config.ts`. The package scripts refer to files in those locations.
They are present in this workspace, but ignored files may not be included in a
fresh clone or deployment artifact. Confirm how those migration and setup
files are provisioned before relying on the setup commands elsewhere.
