import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import SortControl from "@/components/SortControl";
import { Category, Product } from "@/lib/types";
import { notFound } from "next/navigation";

export const revalidate = 60;

export default async function CategoryPage({
  params,
  searchParams
}: {
  params: { slug: string };
  searchParams: { sort?: string };
}) {
  const { data: category } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", params.slug)
    .single<Category>();

  if (!category) return notFound();

  let query = supabase.from("products").select("*").eq("active", true).eq("category_slug", params.slug);

  if (searchParams.sort === "price-asc") query = query.order("price", { ascending: true });
  else if (searchParams.sort === "price-desc") query = query.order("price", { ascending: false });
  else query = query.order("created_at", { ascending: false });

  const { data: products } = await query.returns<Product[]>();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50">Category</p>
          <h1 className="font-display text-3xl">{category.name}</h1>
        </div>
        <SortControl current={searchParams.sort} />
      </div>

      {products && products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="text-ink/60">No products in this category yet.</p>
      )}
    </div>
  );
}

