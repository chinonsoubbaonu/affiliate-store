"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { Product } from "@/lib/types";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then((r) => {
        if (r.status === 401) {
          router.push("/admin/login");
          throw new Error("unauthorized");
        }
        return r.json();
      })
      .then((d) => setProduct(d.product))
      .finally(() => setLoading(false))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href="/admin" className="text-sm text-ink/50 hover:underline">
        ← Back to dashboard
      </Link>
      <h1 className="font-display text-3xl mt-2 mb-6">Edit product</h1>
      {loading ? (
        <p className="text-ink/50">Loading…</p>
      ) : product ? (
        <ProductForm existing={product} />
      ) : (
        <p className="text-ink/50">Product not found.</p>
      )}
    </div>
  );
}
