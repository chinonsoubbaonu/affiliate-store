import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { isAdminRequest } from "@/lib/auth";

export async function GET() {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }

  const [{ count: totalProducts }, { count: activeProducts }, { count: totalClicks }] =
    await Promise.all([
      supabaseAdmin.from("products").select("*", { count: "exact", head: true }),
      supabaseAdmin.from("products").select("*", { count: "exact", head: true }).eq("active", true),
      supabaseAdmin.from("clicks").select("*", { count: "exact", head: true })
    ]);

  return NextResponse.json({
    totalProducts: totalProducts || 0,
    activeProducts: activeProducts || 0,
    totalClicks: totalClicks || 0
  });
}
