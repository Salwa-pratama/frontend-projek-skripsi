import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Path yang memerlukan autentikasi */
const protectedPaths = ["/home"];

/** Path yang publik (tidak perlu auth) */
const publicPaths = ["/masuk", "/daftar", "/api/auth"];

/** Cek apakah path adalah path publik */
function isPublicPath(pathname: string): boolean {
  return publicPaths.some((publicPath) => pathname.startsWith(publicPath));
}

/** Cek apakah path adalah path yang dilindungi */
function isProtectedPath(pathname: string): boolean {
  return protectedPaths.some((protectedPath) =>
    pathname.startsWith(protectedPath),
  );
}

/** Nama cookie access token (sesuai backend) */
const ACCESS_TOKEN_COOKIE = "access_token";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip untuk file static, API routes (kecuali auth), dan path publik
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.startsWith("/public") ||
    pathname.startsWith("/favicon") ||
    (pathname.startsWith("/api") && !pathname.startsWith("/api/auth")) ||
    isPublicPath(pathname)
  ) {
    return NextResponse.next();
  }

  // Cek apakah path dilindungi
  if (isProtectedPath(pathname)) {
    const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

    if (!accessToken) {
      // Redirect ke login dengan callbackUrl
      const loginUrl = new URL("/masuk", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect logged-in users away from auth pages
  if (pathname === "/masuk" || pathname === "/daftar") {
    const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

    if (accessToken) {
      return NextResponse.redirect(new URL("/home", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};
