# Fits

Save Style. Save Carts. Together. — A Shopify app that gives shoppers a 1-click "save for later" experience and gives brands a measurable view of recovered abandoned intent.

This is a working scaffold of the Fits Shopify app. It includes the embedded admin app, a theme app extension that drops a Save button onto product pages, the App Proxy save endpoint, recovery attribution via the `orders/create` webhook, and the GDPR webhooks Shopify requires for App Store review.

## What's in here

```
fits/
├── shopify.app.toml                # App config — scopes, webhooks, redirects
├── shopify.web.toml                # Tells the CLI how to run the web process
├── package.json                    # Remix + Shopify + Polaris + Prisma deps
├── vite.config.js                  # Vite config tuned for `shopify app dev` tunnels
├── jsconfig.json                   # Path aliases (~/* → app/*)
├── prisma/
│   └── schema.prisma               # Session, Shop, SavedItem, SaveEvent
├── app/
│   ├── shopify.server.js           # shopifyApp() instance + auth helpers
│   ├── db.server.js                # Prisma client (HMR-safe)
│   ├── entry.server.jsx
│   ├── root.jsx
│   └── routes/
│       ├── _index.jsx              # Public landing / install form
│       ├── auth.$.jsx              # OAuth callback catch-all
│       ├── auth.login.jsx          # Login form
│       ├── auth.error.server.js
│       ├── app.jsx                 # Embedded admin layout (NavMenu)
│       ├── app._index.jsx          # Dashboard with key metrics
│       ├── app.saves.jsx           # Saved items table
│       ├── app.analytics.jsx       # Top-saved variants
│       ├── app.settings.jsx        # Button label/style/reward copy
│       ├── api.save.jsx            # App Proxy endpoint (storefront → backend)
│       ├── webhooks.app.uninstalled.jsx
│       ├── webhooks.app.scopes_update.jsx
│       ├── webhooks.carts.update.jsx
│       ├── webhooks.orders.create.jsx
│       └── webhooks.compliance.jsx # GDPR (data_request / redact / shop_redact)
└── extensions/
    └── fits-save-button/           # Theme app extension
        ├── shopify.extension.toml
        ├── blocks/save-button.liquid
        ├── assets/fits.js
        └── locales/en.default.json
```

## Prerequisites

- Node 18.20+ or 20.10+ (`node -v`)
- A Shopify Partner account (you have this)
- A development store (create one inside the Partner dashboard)
- Shopify CLI installed: `npm install -g @shopify/cli @shopify/theme`

## Setup

```bash
cd fits
npm install
cp .env.example .env
```

Open `.env` and leave the values blank for now — `shopify app dev` populates them.

## First-run flow

1. **Link to your Partner account.** From the project root:

   ```bash
   npm run config:link
   ```

   The CLI will ask which app to link this code to. Pick the Fits app you've already created in the Partner dashboard, or let the CLI create one for you. This writes your `client_id` into `shopify.app.toml`.

2. **Configure App Proxy.** In Partner dashboard → your app → **App Setup** → **App Proxy**:
   - Subpath prefix: `apps`
   - Subpath: `fits`
   - Proxy URL: leave blank for now (the CLI will fill in your tunnel URL)

   This is what makes `https://{shop}/apps/fits/api/save` route to the Remix `app/routes/api.save.jsx` handler.

3. **Run the dev tunnel.**

   ```bash
   npm run dev
   ```

   The CLI will:
   - prompt you to log in to your Partner account in the browser,
   - spin up a Cloudflare tunnel and update `application_url` + redirect URLs,
   - run `prisma migrate deploy` against the local SQLite DB,
   - start the Remix dev server,
   - start the theme app extension dev server,
   - print an install URL — open it to install the app on your dev store.

4. **Add the Save button to your storefront.** In your dev store's admin → **Online Store** → **Themes** → **Customize** → on a product page, click **Add block** → search for "Fits". Drop it where you want the Save button to appear.

5. **Try it.** Click Save on a product. Refresh — the button should remember its state. Then check the embedded Fits admin → Saves to confirm the row landed.

## Deploying to Shopify (production)

```bash
npm run deploy
```

This pushes the theme app extension to Shopify and bumps your app version. Your Remix backend still needs to be hosted somewhere reachable — common options:

- **Fly.io / Render / Railway**: deploy the Remix app, set `SHOPIFY_API_KEY`, `SHOPIFY_API_SECRET`, `SCOPES`, `SHOPIFY_APP_URL`, and `DATABASE_URL` (Postgres) as env vars.
- Then update `application_url` and `redirect_urls` in `shopify.app.toml` to your production domain and re-run `npm run deploy`.

For production swap `provider = "sqlite"` → `provider = "postgresql"` in `prisma/schema.prisma` and run `prisma migrate dev --name init` against the new DB.

## Submitting to the App Store

When you're ready: Partner Dashboard → your app → **Distribution** → **App Store**. Run the AI-powered self-review first (under the Distribution tab), then submit. Initial review takes 4–7 business days. The GDPR webhooks in `app/routes/webhooks.compliance.jsx` are required and tested during review.

## Shopper data model — the cheat sheet

- A **save** is `(shopDomain, customerKey, variantId)`. `customerKey` is either the logged-in `customer.id` or a stable `anon_*` token kept in `localStorage`.
- A **recovery** happens when the `orders/create` webhook fires for an order whose customer (by id) or email matches an active SavedItem with one of the order's variants. We mark `recoveredAt` and emit a `recovered_purchase` SaveEvent.
- The `SaveEvent` table is append-only — that's what powers the analytics view, and lets you backfill metrics later without coupling to current `SavedItem` state.

## Things to build next

- A "Saved items" drawer the shopper can pop open from the storefront (the API GET endpoint already returns their list).
- Email back-in-stock notifications for saved variants whose inventory just came back.
- A merchant-side billing flow via `@shopify/shopify-app-remix` Billing API.
- Proper `customers/data_request` fulfillment (currently logged; should write to a `DataRequest` table and email the merchant).
