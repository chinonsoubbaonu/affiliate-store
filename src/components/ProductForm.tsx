"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Category, Product } from "@/lib/types";

type FormState = {
  name: string;
  description: string;
  image_url: string;
  price: string;
  previous_price: string;
  brand: string;
  rating: string;
  category_slug: string;
  retailer: string;
  affiliate_url: string;
  product_url: string;
  group_key: string;
  featured: boolean;
  active: boolean;
};

const EMPTY: FormState = {
  name: "",
  description: "",
  image_url: "",
  price: "",
  previous_price: "",
  brand: "",
  rating: "",
  category_slug: "",
  retailer: "",
  affiliate_url: "",
  product_url: "",
  group_key: "",
  featured: false,
  active: true
};

export default function ProductForm({ existing }: { existing?: Product }) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [categories, setCategories] = useState<Category[]>([]);
  const [fetchingMeta, setFetchingMeta] = useState(false);
  const [metaNote, setMetaNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []));
  }, []);

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name || "",
        description: existing.description || "",
        image_url: existing.image_url || "",
        price: existing.price?.toString() || "",
        previous_price: existing.previous_price?.toString() || "",
        brand: existing.brand || "",
        rating: existing.rating?.toString() || "",
        category_slug: existing.category_slug || "",
        retailer: existing.retailer || "",
        affiliate_url: existing.affiliate_url || "",
        product_url: existing.product_url || "",
        group_key: existing.group_key || "",
        featured: existing.featured,
        active: existing.active
      });
    }
  }, [existing]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleAutoFill() {
    if (!form.product_url) {
      setError("Paste the product URL first, then click Auto-fill.");
      return;
    }
    setFetchingMeta(true);
    setError("");
    setMetaNote("");
    const res = await fetch("/api/admin/fetch-metadata", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: form.product_url })
    });
    const data = await res.json();
    setFetchingMeta(false);
    if (data.error) {
      setError(data.error);
      return;
    }
    setForm((f) => ({
      ...f,
      name: f.name || data.title || "",
      image_url: f.image_url || data.image || "",
      description: f.description || data.description || ""
    }));
    if (data.note) setMetaNote(data.note);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      price: form.price ? Number(form.price) : "",
      previous_price: form.previous_price ? Number(form.previous_price) : "",
      rating: form.rating ? Number(form.rating) : ""
    };

    const res = await fetch(existing ? `/api/products/${existing.id}` : "/api/products", {
      method: existing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setSaving(false);
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Something went wrong saving this product.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <section className="border border-line rounded-card p-5 bg-white space-y-3">
        <h2 className="font-semibold text-sm">1. Paste the affiliate/product link</h2>
        <Field label="Retailer product URL (with your affiliate/referral tracking already in it)">
          <input
            value={form.product_url}
            onChange={(e) => update("product_url", e.target.value)}
            placeholder="https://www.amazon.com/dp/XXXXXXX?tag=your-affiliate-id"
            className="input"
          />
        </Field>
        <button
          type="button"
          onClick={handleAutoFill}
          disabled={fetchingMeta}
          className="text-sm font-semibold bg-panel border border-line rounded-full px-4 py-2 disabled:opacity-50"
        >
          {fetchingMeta ? "Fetching…" : "Auto-fill name, image & description"}
        </button>
        {metaNote && <p className="text-xs text-ink/50">{metaNote}</p>}
      </section>

      <section className="border border-line rounded-card p-5 bg-white space-y-3">
        <h2 className="font-semibold text-sm">2. Review the details</h2>
        <Field label="Product name *">
          <input value={form.name} onChange={(e) => update("name", e.target.value)} required className="input" />
        </Field>
        <Field label="Image URL">
          <input
            value={form.image_url}
            onChange={(e) => update("image_url", e.target.value)}
            className="input"
          />
        </Field>
        <Field label="Description">
          <textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            rows={4}
            className="input"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Brand">
            <input value={form.brand} onChange={(e) => update("brand", e.target.value)} className="input" />
          </Field>
          <Field label="Rating (0–5)">
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={form.rating}
              onChange={(e) => update("rating", e.target.value)}
              className="input"
            />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Price *">
            <input
              type="number"
              step="0.01"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              required
              className="input"
            />
          </Field>
          <Field label="Previous price (for showing a discount)">
            <input
              type="number"
              step="0.01"
              value={form.previous_price}
              onChange={(e) => update("previous_price", e.target.value)}
              className="input"
            />
          </Field>
        </div>
        <Field label="Category">
          <select
            value={form.category_slug}
            onChange={(e) => update("category_slug", e.target.value)}
            className="input"
          >
            <option value="">No category</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
      </section>

      <section className="border border-line rounded-card p-5 bg-white space-y-3">
        <h2 className="font-semibold text-sm">3. Retailer &amp; affiliate link</h2>
        <Field label="Retailer name *">
          <input
            value={form.retailer}
            onChange={(e) => update("retailer", e.target.value)}
            placeholder="Amazon, Walmart, Target…"
            required
            className="input"
          />
        </Field>
        <Field label="Affiliate URL (this is where 'Shop now' sends the customer) *">
          <input
            value={form.affiliate_url}
            onChange={(e) => update("affiliate_url", e.target.value)}
            placeholder="https://www.amazon.com/dp/XXXXXXX?tag=your-affiliate-id"
            required
            className="input"
          />
        </Field>
        <Field label="Comparison group key (optional — give the same value to listings of the identical product at different retailers, to show a price comparison)">
          <input
            value={form.group_key}
            onChange={(e) => update("group_key", e.target.value)}
            placeholder="e.g. sony-wh1000xm5"
            className="input"
          />
        </Field>
        <div className="flex gap-6 pt-1">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => update("featured", e.target.checked)}
            />
            Feature on homepage
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => update("active", e.target.checked)}
            />
            Visible on storefront
          </label>
        </div>
      </section>

      {error && <p className="text-sm text-signalDark">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="bg-ink text-paper font-semibold px-6 py-3 rounded-full disabled:opacity-50"
      >
        {saving ? "Saving…" : existing ? "Save changes" : "Publish product"}
      </button>

      <style jsx global>{`
        .input {
          width: 100%;
          border: 1px solid #e4ded2;
          border-radius: 8px;
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-ink/60">{label}</span>
      {children}
    </label>
  );
}
