import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";

export default function PriceLadder({
  offers,
  activeId
}: {
  offers: Product[];
  activeId: string;
}) {
  if (offers.length < 2) return null;

  const sorted = [...offers].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  const lowest = sorted[0].price;

  return (
    <div className="border border-line rounded-card overflow-hidden bg-white">
      <p className="px-4 pt-4 text-xs uppercase tracking-wide text-ink/50">
        Compare {sorted.length} retailers
      </p>
      <ul className="divide-y divide-line mt-2">
        {sorted.map((offer, i) => {
          const isBest = offer.price === lowest;
          const isActive = offer.id === activeId;
          return (
            <li
              key={offer.id}
              className={`flex items-center justify-between px-4 py-3 ${
                isActive ? "bg-panel/50" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-ink/40 w-4">{i + 1}</span>
                <span className="text-sm font-semibold">{offer.retailer}</span>
                {isBest && (
                  <span className="text-[10px] font-bold uppercase tracking-wide bg-trust text-white px-2 py-0.5 rounded-full">
                    Best price
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-base">
                  {formatPrice(offer.price, offer.currency)}
                </span>
                <a
                  href={`/go/${offer.id}`}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="text-xs font-semibold bg-ink text-paper px-3 py-1.5 rounded-full hover:bg-ink/80"
                >
                  Shop
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
