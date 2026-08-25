import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";
import { formatPrice, discountPercent } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.previous_price);

  return (
    <Link
      href={`/product/${product.id}`}
      className="group block rounded-card border border-line bg-white overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-square bg-panel">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-contain p-4"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink/30 text-sm">
            No image
          </div>
        )}
        {discount && (
          <div className="price-tag-notch absolute top-3 left-0 bg-signal text-white text-xs font-bold px-3 py-1">
            -{discount}%
          </div>
        )}
      </div>
      <div className="p-3 space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-ink/50">{product.retailer}</p>
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">{product.name}</h3>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="font-display font-semibold text-lg">
            {formatPrice(product.price, product.currency)}
          </span>
          {product.previous_price && discount && (
            <span className="text-xs text-ink/40 line-through">
              {formatPrice(product.previous_price, product.currency)}
            </span>
          )}
        </div>
        {product.rating && (
          <p className="text-xs text-tag">
            {"★".repeat(Math.round(product.rating))}
            <span className="text-ink/30">{"★".repeat(5 - Math.round(product.rating))}</span>{" "}
            <span className="text-ink/50">{product.rating.toFixed(1)}</span>
          </p>
        )}
      </div>
    </Link>
  );
}
