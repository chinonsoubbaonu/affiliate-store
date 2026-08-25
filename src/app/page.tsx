import Link from "next/link";
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import { Category, Product } from "@/lib/types";

export const revalidate = 60;

async function getData() {
  const [{ data: categories }, { data: featured }, { data: deals }, { data: latest }] =
    await Promise.all([
      supabase.from("categories").select("*").order("sort_order"),
      supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .eq("featured", true)
        .limit(8),
      supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .not("previous_price", "is", null)
        .order("created_at", { ascending: false })
        .limit(8),
      supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .order("created_at", { ascending: false })
        .limit(8)
    ]);

  return {
    categories: (categories as Category[]) || [],
    featured: (featured as Product[]) || [],
    deals: (deals as Product[]) || [],
    latest: (latest as Product[]) || []
  };
}

export default async function HomePage() {
  const { categories, featured, deals, latest } = await getData();
  const isEmpty = featured.length === 0 && deals.length === 0 && latest.length === 0;

  return (
    <div>
      <section className="border-b border-line bg-panel/40">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-signalDark font-semibold mb-3">
              One search. Every retailer.
            </p>
            <h1 className="font-display text-4xl md:text-5xl leading-[1.05] italic">
              Find it once, <span className="not-italic">buy it for less.</span>
            </h1>
            <p className="mt-4 text-ink/70 max-w-md">
              We line up the same product across Amazon, Walmart, Target, eBay and more, so you
              always see who has the better price before you check out.
            </p>
            <div className="mt-6 flex gap-3 flex-wrap">
              {categories.slice(0, 4).map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="text-sm font-semibold border border-ink/20 rounded-full px-4 py-2 hover:bg-ink hover:text-paper transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <div className="border border-line bg-white rounded-card p-6 rotate-1">
              <div className="flex items-center justify-between text-xs text-ink/50 mb-3">
                <span>PRICE CHECK</span>
                <span>3 retailers</span>
              </div>
              {["Amazon", "Walmart", "Target"].map((r, i) => (
                <div
                  key={r}
                  className={`flex items-center justify-between py-2 ${
                    i > 0 ? "border-t border-line" : ""
                  }`}
                >
                  <span className="text-sm font-medium">{r}</span>
                  <span className="font-display">
                    {i === 0 ? "$79.99" : i === 1 ? "$74.50" : "$79.99"}
                  </span>
                </div>
              ))}
              <div className="mt-3 text-xs font-bold text-trust">Walmart is $5.49 cheaper</div>
            </div>
          </div>
        </div>
      </section>

      {isEmpty && (
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <p className="font-display text-2xl italic mb-2">No products yet</p>
          <p className="text-ink/60 max-w-md mx-auto">
            Head to <Link href="/admin" className="underline">/admin</Link> and paste your first
            affiliate link to bring your storefront to life.
          </p>
        </div>
      )}

      {deals.length > 0 && (
        <Section id="deals" title="Today's deals" subtitle="Prices dropped recently">
          {deals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Section>
      )}

      {featured.length > 0 && (
        <Section title="Featured picks" subtitle="Hand-picked by us">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Section>
      )}

      {latest.length > 0 && (
        <Section title="New arrivals" subtitle="Just added">
          {latest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Section>
      )}
    </div>
  );
}

function Section({
  id,
  title,
  subtitle,
  children
}: {
  id?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-4 py-10 scroll-mt-24">
      <div className="flex items-baseline justify-between mb-5">
        <div>
          <h2 className="font-display text-2xl">{title}</h2>
          <p className="text-sm text-ink/50">{subtitle}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{children}</div>
    </section>
  );
}
