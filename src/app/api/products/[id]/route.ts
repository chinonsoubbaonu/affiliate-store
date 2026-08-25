import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { isAdminRequest } from "@/lib/auth";

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 404 });
  return NextResponse.json({ product: data });
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }
  const body = await request.json();

  const { data, error } = await supabaseAdmin
    .from("products")
    .update({
      name: body.name,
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
      active: body.active !== false,
      updated_at: new Date().toISOString()
    })
    .eq("id", params.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ product: data });
}

export async function DELETE(_request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }
  const { error } = await supabaseAdmin.from("products").delete().eq("id", params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
