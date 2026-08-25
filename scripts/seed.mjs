// Run with: npm run seed
// Requires .env.local to already have SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SUPABASE_URL set.
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => {
      const idx = l.indexOf("=");
      return [l.slice(0, idx).trim(), l.slice(idx + 1).trim()];
    })
);

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

const demoProducts = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    slug: "wireless-noise-cancelling-headphones-amz",
    description: "Over-ear wireless headphones with active noise cancellation and 30-hour battery life.",
    image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    price: 89.99,
    previous_price: 129.99,
    brand: "SoundCore",
    rating: 4.6,
    category_slug: "electronics",
    retailer: "Amazon",
    affiliate_url: "https://www.amazon.com/s?k=wireless+headphones&tag=your-affiliate-id",
    product_url: "https://www.amazon.com/s?k=wireless+headphones",
    group_key: "demo-headphones",
    featured: true,
    active: true
  },
  {
    name: "Wireless Noise-Cancelling Headphones",
    slug: "wireless-noise-cancelling-headphones-wmt",
    description: "Over-ear wireless headphones with active noise cancellation and 30-hour battery life.",
    image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    price: 84.5,
    previous_price: null,
    brand: "SoundCore",
    rating: 4.6,
    category_slug: "electronics",
    retailer: "Walmart",
    affiliate_url: "https://www.walmart.com/search?q=wireless+headphones",
    product_url: "https://www.walmart.com/search?q=wireless+headphones",
    group_key: "demo-headphones",
    featured: false,
    active: true
  },
  {
    name: "Professional Stand Blender",
    slug: "professional-stand-blender",
    description: "1200-watt countertop blender for smoothies, soups, and crushed ice.",
    image_url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800",
    price: 99.99,
    previous_price: 139.99,
    brand: "Ninja",
    rating: 4.8,
    category_slug: "home-kitchen",
    retailer: "Amazon",
    affiliate_url: "https://www.amazon.com/s?k=stand+blender&tag=your-affiliate-id",
    product_url: "https://www.amazon.com/s?k=stand+blender",
    group_key: "",
    featured: true,
    active: true
  },
  {
    name: "Everyday Running Shoes",
    slug: "everyday-running-shoes",
    description: "Lightweight running shoes with breathable mesh and responsive cushioning.",
    image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    price: 74.0,
    previous_price: null,
    brand: "Nike",
    rating: 4.5,
    category_slug: "fitness",
    retailer: "Target",
    affiliate_url: "https://www.target.com/s?searchTerm=running+shoes",
    product_url: "https://www.target.com/s?searchTerm=running+shoes",
    group_key: "",
    featured: true,
    active: true
  }
];

const { error } = await supabase.from("products").upsert(demoProducts, { onConflict: "slug" });
if (error) {
  console.error("Seeding failed:", error.message);
  process.exit(1);
}
console.log(`Seeded ${demoProducts.length} demo products. Replace the affiliate_url values with your real ones before going live.`);
