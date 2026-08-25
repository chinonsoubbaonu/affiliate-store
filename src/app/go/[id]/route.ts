import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const { data: product } = await supabaseAdmin
    .from("products")
    .select("id, affiliate_url, active")
    .eq("id", params.id)
    .single();

  if (!product || !product.affiliate_url) {
    return NextResponse.redirect(new URL("/", _request.url));
  }

  // Fire-and-forget click log; never block the redirect on analytics.
  supabaseAdmin
    .from("clicks")
    .insert({ product_id: product.id })
    .then(() => {});

  return NextResponse.redirect(product.affiliate_url, { status: 302 });
}
