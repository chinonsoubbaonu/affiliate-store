-- Run this whole file once in the Supabase dashboard: SQL Editor > New query > paste > Run.

create extension if not exists "pgcrypto";

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text default '',
  image_url text default '',
  price numeric,
  previous_price numeric,
  currency text not null default 'USD',
  brand text default '',
  rating numeric,
  category_slug text references categories(slug) on delete set null,
  retailer text not null,
  affiliate_url text not null,
  product_url text default '',
  group_key text default '',      -- same value = "the same product" so it can be price-compared across retailers
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category on products(category_slug);
create index if not exists idx_products_group on products(group_key);
create index if not exists idx_products_active on products(active);

create table if not exists clicks (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists idx_clicks_product on clicks(product_id);

-- Row Level Security: the public can only ever READ. All writes go through
-- server-side API routes that use the service role key, which bypasses RLS.
alter table categories enable row level security;
alter table products enable row level security;
alter table clicks enable row level security;

drop policy if exists "public read categories" on categories;
create policy "public read categories" on categories for select using (true);

drop policy if exists "public read active products" on products;
create policy "public read active products" on products for select using (active = true);

-- no select/insert policy for clicks for the public; only the server (service role) writes them.

-- A few starter categories so the storefront isn't empty.
insert into categories (name, slug, sort_order) values
  ('Electronics', 'electronics', 1),
  ('Home & Kitchen', 'home-kitchen', 2),
  ('Fashion', 'fashion', 3),
  ('Beauty', 'beauty', 4),
  ('Fitness', 'fitness', 5)
on conflict (slug) do nothing;
