import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Product } from "@/lib/types";
import { formatPrice, discountPercent } from "@/lib/format";
import PriceLadder from "@/components/PriceLadder";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

export default async function ProductPage({ params }: { params: { id: string } }) {
  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("id", params.id)
    .eq("active", true)
    .single<Product>();

  if (!product) return notFound();

  const [{ data: offers }, { data: related }] = await Promise.all([
    product.group_key
      ? supabase
          .from("products")
          .select("*")
          .eq("group_key", product.group_key)
          .eq("active", true)
          .returns<Product[]>()
      : Promise.resolve({ data: [product] as Product[] }),
    supabase
      .from("products")
      .select("*")
      .eq("category_slug", product.category_slug)
      .eq("active", true)
      .neq("id", product.id)
      .limit(4)
      .returns<Product[]>()
  ]);

  const discount = discountPercent(product.price, product.previous_price);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <nav className="text-xs text-ink/50 mb-6 flex gap-1.5">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        {product.category_slug && (
          <>
            <Link href={`/category/${product.category_slug}`} className="hover:underline capitalize">
              {product.category_slug.replace("-", " ")}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-ink/70 truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative aspect-square bg-panel rounded-card border border-line">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-8"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-ink/30">
              No image
            </div>
          )}
          {discount && (
            <div className="price-tag-notch absolute top-4 left-0 bg-signal text-white text-sm font-bold px-4 py-1.5">
              -{discount}% off
            </div>
          )}
        </div>

        <div>
          {product.brand && (
            <p className="text-xs uppercase tracking-wide text-ink/50">{product.brand}</p>
          )}
          <h1 className="font-display text-3xl mt-1 leading-tight">{product.name}</h1>

          {product.rating && (
            <p className="text-sm text-tag mt-2">
              {"★".repeat(Math.round(product.rating))}
              <span className="text-ink/30">{"★".repeat(5 - Math.round(product.rating))}</span>{" "}
              <span className="text-ink/50">{product.rating.toFixed(1)} rating</span>
            </p>
          )}

          <div className="flex items-baseline gap-3 mt-4">
            <span className="font-display text-4xl">{formatPrice(product.price, product.currency)}</span>
            {product.previous_price && discount && (
              <span className="text-ink/40 line-through">
                {formatPrice(product.previous_price, product.currency)}
              </span>
            )}
          </div>
          <p className="text-xs text-ink/50 mt-1">at {product.retailer}</p>

          <a
            href={`/go/${product.id}`}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="mt-6 inline-block bg-signal hover:bg-signalDark text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Shop now at {product.retailer} →
          </a>
          <p className="text-[11px] text-ink/40 mt-2 max-w-sm">
            You'll be taken to {product.retailer} to complete your purchase. We may earn a
            commission from qualifying orders.
          </p>

          {product.description && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="font-semibold text-sm mb-2">About this product</h2>
              <p className="text-sm text-ink/70 whitespace-pre-line">{product.description}</p>
            </div>
          )}

          {offers && offers.length > 1 && (
            <div className="mt-8">
              <PriceLadder offers={offers} activeId={product.id} />
            </div>
          )}
        </div>
      </div>

      {related && related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl mb-5">You might also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
