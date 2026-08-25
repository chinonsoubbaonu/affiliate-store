# Fetchly — an affiliate shopping storefront

A working starter for the idea in your brief: a storefront where you paste affiliate links,
products get their own pages, "Shop now" sends the customer to the retailer through your
affiliate link, and an admin dashboard lets you manage everything without touching code.

**What's built (the realistic MVP, per section 24 of your brief):**
- Public storefront: homepage, categories, search, product pages
- Multi-retailer price comparison ("price ladder") when you tag two listings as the same product
- Deals section (auto-detected from any product with a discounted price)
- Admin dashboard: add/edit/delete products, paste-a-link auto-fill for name/image/description,
  category management, click and product stats
- Affiliate click tracking and redirect (`/go/[id]`)
- Mobile-responsive, distinct visual design (not a generic template)

**What's intentionally NOT built yet** (per your brief's own MVP scoping in section 24):
AI natural-language search, an AI shopping assistant, automatic multi-tenant storefronts
(the "SaaS" version), and fully automated price scraping. See "Growing this later" below for why,
and how to add them.

---

## 1. What you're getting, in plain terms

- A **website** (built with Next.js, a standard web framework) that looks and works like a real
  store.
- A **database** (Supabase, a free hosted Postgres database) that stores your products.
- An **admin area** at `/admin` only you can access, protected by a password you choose.
- No servers to manage — you'll deploy this to **Vercel**, which is free for a project this size.

You don't need to understand the code to run this. Follow the steps below in order.

---

## 2. One-time setup (about 20 minutes)

### Step A — Create your free database (Supabase)

1. Go to [supabase.com](https://supabase.com) and sign up (free).
2. Click **New project**. Pick any name and password (save the password somewhere).
3. Once the project is ready, click the **SQL Editor** in the left sidebar.
4. Open the file `supabase/schema.sql` from this project, copy its entire contents, paste it
   into the SQL editor, and click **Run**. This creates your tables and starter categories.
5. Click **Project Settings → API**. You'll need three values from this page in Step C:
   - **Project URL**
   - **anon public** key
   - **service_role** key (click "Reveal" — keep this one secret, never share it publicly)

### Step B — Get the code onto your computer

If you're not using a code editor yet, install [VS Code](https://code.visualstudio.com) (free)
and [Node.js](https://nodejs.org) (free, choose the "LTS" version).

1. Unzip the project folder you downloaded from this chat.
2. Open that folder in VS Code.
3. Open a terminal inside VS Code (menu: **Terminal → New Terminal**) and run:
   ```
   npm install
   ```
   This downloads the pieces the project depends on. It only needs to be done once.

### Step C — Connect the code to your database

1. In the project folder, duplicate the file `.env.example` and rename the copy to `.env.local`.
2. Open `.env.local` and fill in the values:
   ```
   NEXT_PUBLIC_SUPABASE_URL=          <- Project URL from Step A
   NEXT_PUBLIC_SUPABASE_ANON_KEY=     <- anon public key from Step A
   SUPABASE_SERVICE_ROLE_KEY=         <- service_role key from Step A
   ADMIN_PASSWORD=                    <- make up a password for your /admin login
   ADMIN_SESSION_SECRET=              <- make up any long random string, e.g. mash your keyboard
   NEXT_PUBLIC_SITE_NAME=Fetchly      <- or whatever you want to call your store
   ```

### Step D — Run it on your own computer to try it out

In the terminal, run:
```
npm run dev
```
Then open `http://localhost:3000` in your browser. You should see the (empty) storefront.

Optional: run `npm run seed` once to add 4 demo products so you can see how things look before
adding your own. (It reads your `.env.local`, so do this after Step C.)

Go to `http://localhost:3000/admin`, log in with your `ADMIN_PASSWORD`, and click **Add product**
to paste your first real affiliate link.

---

## 3. Deploying it live, for free

### Step A — Put the code on GitHub

1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Create a **New repository** (any name, keep it private if you like).
3. Follow GitHub's instructions on that page under "…or push an existing repository from the
   command line" — copy/paste those commands into your VS Code terminal.

### Step B — Deploy to Vercel (free)

1. Go to [vercel.com](https://vercel.com) and sign up using your GitHub account.
2. Click **Add New → Project**, and select the GitHub repository you just created.
3. Before clicking Deploy, open **Environment Variables** and add the exact same six values
   from your `.env.local` file.
4. Click **Deploy**. In about a minute, Vercel gives you a live URL like
   `https://fetchly.vercel.app` — that's your real, public website.
5. Visit `https://your-site.vercel.app/admin` to log in and start adding products.

From now on, every time you push a code change to GitHub, Vercel automatically redeploys the
site. Adding/editing products never requires a redeploy — that happens instantly through the
admin dashboard, since products live in Supabase, not in the code.

### Optional — a custom domain

In Vercel, go to your project → **Settings → Domains** and follow the instructions to connect a
domain you buy from any registrar (e.g., Namecheap, Google Domains). Free tier included.

---

## 4. Adding your first real products

1. Sign up for the affiliate program of each retailer you want (e.g., **Amazon Associates**,
   **Walmart Creator**, **eBay Partner Network**, **Target Affiliate Program via Impact/Rakuten**).
   Each program has its own approval process and rules — read them before launching publicly.
2. Get an affiliate link for a product from that program's dashboard.
3. In `/admin/products/new`, paste that link into "Retailer product URL" and click **Auto-fill**
   — this pulls the product's public title, image, and description (the same standard metadata
   sites publish for link previews in iMessage/Slack/etc.). It does **not** fetch price
   automatically — retailer prices change constantly and are usually only reliably available
   through each program's official product API, so enter and double-check the price yourself.
4. Fill in the retailer name and paste the **same affiliate link** again into "Affiliate URL"
   (this is the one "Shop now" actually uses).
5. To show a price comparison across retailers, give two listings of the identical product the
   same **comparison group key**, e.g. `sony-wh1000xm5`.

---

## 5. Legal basics you shouldn't skip

- **FTC disclosure**: the footer already includes a disclosure, but U.S. law (and most other
  countries' equivalents) requires clear, close-to-the-link disclosure that a link is an
  affiliate link. Read the FTC's [Endorsement Guides](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
  before launching.
- **Each retailer's affiliate terms** govern what you're allowed to do with their product data,
  images, and prices (e.g., Amazon Associates has specific rules about caching prices and using
  their images). Read the program terms for every retailer you add.
- **Privacy policy / cookies**: if you add analytics or run ads later, you'll need a privacy
  policy and, depending on your audience's location, a cookie consent banner.

This project gives you the technical pieces; it doesn't substitute for reading each program's
terms of service.

---

## 6. Growing this later

The brief's later sections (multi-tenant "storefront-as-a-service," an AI shopping assistant,
natural-language search) are real, buildable next steps once the MVP is validated — but they're
each a project of their own:

- **AI shopping assistant / natural-language search**: add a Claude or OpenAI API call in a new
  `/api/assistant` route that reads your `products` table and ranks matches against the
  customer's question.
- **Automatic price updates**: replace the OG-tag auto-fill with each retailer's official
  Product Advertising / affiliate API (e.g., Amazon PA-API), which is the ToS-compliant way to
  get live prices.
- **Multiple storefronts (SaaS)**: add a `stores` table, a `store_id` column on `products`, and
  subdomain or path-based routing (`store.fetchly.app` or `fetchly.app/store/name`) — the
  database and admin patterns here extend directly.

---

## 7. Project structure, if you're curious

```
src/app/            pages and API routes (Next.js "App Router")
src/components/     reusable UI pieces (product card, price comparison, forms)
src/lib/            database clients, auth, formatting helpers
supabase/schema.sql the entire database structure — run once in Supabase's SQL editor
scripts/seed.mjs    optional demo data
```
