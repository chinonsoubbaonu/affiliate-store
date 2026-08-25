import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { isAdminRequest } from "@/lib/auth";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 80);
}

export async function GET(request: NextRequest) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ products: data });
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }

  const body = await request.json();

  if (!body.name || !body.retailer || !body.affiliate_url) {
    return NextResponse.json(
      { error: "Name, retailer, and affiliate URL are required." },
      { status: 400 }
    );
  }

  const baseSlug = slugify(body.name) || "product";
  const uniqueSlug = `${baseSlug}-${Math.random().toString(36).slice(2, 7)}`;

  const { data, error } = await supabaseAdmin
    .from("products")
    .insert({
      name: body.name,
      slug: uniqueSlug,
      description: body.description || "",
      image_url: body.image_url || "",
      price: body.price === "" ? null : body.price,
      previous_price: body.previous_price === "" ? null : body.previous_price,
      currency: body.currency || "USD",
      brand: body.brand || "",
      rating: body.rating === "" ? null : body.rating,
      category_slug: body.category_slug || null,
      retailer: body.retailer,
      affiliate_url: body.affiliate_url,
      product_url: body.product_url || "",
      group_key: body.group_key || "",
      featured: !!body.featured,
      active: body.active !== false
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ product: data }, { status: 201 });
}
