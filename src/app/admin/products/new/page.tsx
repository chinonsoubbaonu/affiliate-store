import Link from "next/link";
import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href="/admin" className="text-sm text-ink/50 hover:underline">
        ← Back to dashboard
      </Link>
      <h1 className="font-display text-3xl mt-2 mb-6">Add a product</h1>
      <ProductForm />
    </div>
  );
}
