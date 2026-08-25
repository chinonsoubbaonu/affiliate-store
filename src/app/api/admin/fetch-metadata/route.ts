import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";

function extractMeta(html: string, property: string): string {
  // Matches <meta property="og:title" content="..."> in either attribute order.
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${property}["'][^>]+content=["']([^"']*)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+property=["']${property}["']`, "i"),
    new RegExp(`<meta[^>]+name=["']${property}["'][^>]+content=["']([^"']*)["']`, "i")
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return decodeHtmlEntities(match[1]);
  }
  return "";
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }

  const { url } = await request.json().catch(() => ({ url: "" }));
  if (!url || typeof url !== "string") {
    return NextResponse.json({ error: "A URL is required." }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; LinkPreviewBot/1.0; +https://example.com) AppleWebKit/537.36"
      },
      redirect: "follow"
    });
    const html = await res.text();

    const title = extractMeta(html, "og:title") || (html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "");
    const image = extractMeta(html, "og:image");
    const description =
      extractMeta(html, "og:description") || extractMeta(html, "description");

    return NextResponse.json({
      title: decodeHtmlEntities(title).trim(),
      image,
      description: description.trim(),
      note:
        "Price and availability weren't fetched automatically — most retailers require their official affiliate API for reliable, ToS-compliant pricing data. Please enter the price yourself and double check it against the live listing."
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Couldn't reach that URL. You can still fill in the fields manually." },
      { status: 200 }
    );
  }
}
