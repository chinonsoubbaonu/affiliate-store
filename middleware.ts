import { NextRequest, NextResponse } from "next/server";

// Edge middleware can't use Node's crypto module the way src/lib/auth.ts does,
// so this does a cheap "is a cookie present" pre-check. The real, cryptographic
// check happens again in every admin page/API route via isAdminRequest().
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    const hasCookie = request.cookies.has("admin_session");
    if (!hasCookie) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
