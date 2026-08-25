import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { Product } from "@/lib/types";

export default async function SearchPage({
  searchParams
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q || "").trim();

  let products: Product[] = [];
  if (q) {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("active", true)
      .or(`name.ilike.%${q}%,brand.ilike.%${q}%,description.ilike.%${q}%`)
      .limit(40)
      .returns<Product[]>();
    products = data || [];
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="max-w-lg mb-8">
        <SearchBar initialQuery={q} />
      </div>

      {q ? (
        <>
          <p className="text-sm text-ink/60 mb-6">
            {products.length} result{products.length === 1 ? "" : "s"} for "{q}"
          </p>
          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <p className="text-ink/60">
              No matches. Try a shorter or more general term.
            </p>
          )}
        </>
      ) : (
        <p className="text-ink/60">Type something to search the catalog.</p>
      )}
    </div>
  );
}
