"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";

type Stats = { totalProducts: number; activeProducts: number; totalClicks: number };

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function load() {
    setLoading(true);
    const [productsRes, statsRes] = await Promise.all([
      fetch("/api/products"),
      fetch("/api/admin/stats")
    ]);
    if (productsRes.status === 401 || statsRes.status === 401) {
      router.push("/admin/login");
      return;
    }
    const productsData = await productsRes.json();
    const statsData = await statsRes.json();
    setProducts(productsData.products || []);
    setStats(statsData);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this product? This can't be undone.")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Dashboard</h1>
        <div className="flex gap-3">
          <Link
            href="/admin/products/new"
            className="bg-signal hover:bg-signalDark text-white font-semibold text-sm px-4 py-2 rounded-full"
          >
            + Add product
          </Link>
          <button onClick={handleLogout} className="text-sm text-ink/60 underline">
            Log out
          </button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-3 gap-4 mb-10">
          <StatCard label="Total products" value={stats.totalProducts} />
          <StatCard label="Live on storefront" value={stats.activeProducts} />
          <StatCard label="Affiliate clicks" value={stats.totalClicks} />
        </div>
      )}

      {loading ? (
        <p className="text-ink/50">Loading…</p>
      ) : products.length === 0 ? (
        <div className="border border-dashed border-line rounded-card p-12 text-center">
          <p className="font-display text-xl italic mb-2">No products yet</p>
          <p className="text-sm text-ink/60 mb-4">Paste your first affiliate link to get started.</p>
          <Link
            href="/admin/products/new"
            className="inline-block bg-ink text-paper text-sm font-semibold px-4 py-2 rounded-full"
          >
            Add your first product
          </Link>
        </div>
      ) : (
        <div className="border border-line rounded-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-panel text-left text-xs uppercase tracking-wide text-ink/50">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Retailer</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-medium max-w-xs truncate">{p.name}</td>
                  <td className="px-4 py-3 text-ink/70">{p.retailer}</td>
                  <td className="px-4 py-3">{formatPrice(p.price, p.currency)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        p.active ? "bg-trust/10 text-trust" : "bg-ink/10 text-ink/50"
                      }`}
                    >
                      {p.active ? "Live" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                    <Link href={`/admin/products/${p.id}/edit`} className="text-sm underline">
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-sm text-signalDark underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-line rounded-card p-5 bg-white">
      <p className="text-xs uppercase tracking-wide text-ink/50">{label}</p>
      <p className="font-display text-3xl mt-1">{value}</p>
    </div>
  );
}
