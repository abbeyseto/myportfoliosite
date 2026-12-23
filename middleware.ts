import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Serves the Aura site on its own subdomain from this same deployment.
 *
 * aura.adenleabiodun.com/            -> /aura
 * aura.adenleabiodun.com/privacy     -> /aura/privacy
 *
 * The apex keeps the portfolio, but /aura/* on the apex belongs to the
 * subdomain, so it is redirected there. That gives Aura one canonical address
 * while the path form keeps working for existing links and bookmarks.
 */
const AURA_HOSTS = new Set(["aura.adenleabiodun.com", "aura.localhost"]);
const APEX_HOSTS = new Set(["adenleabiodun.com", "www.adenleabiodun.com"]);

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") ?? "")
    .split(":")[0]
    .toLowerCase();

  const { pathname } = request.nextUrl;

  // Apex /aura/* -> subdomain, so Aura has a single canonical home.
  if (
    APEX_HOSTS.has(host) &&
    (pathname === "/aura" || pathname.startsWith("/aura/"))
  ) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "aura.adenleabiodun.com";
    url.port = "";
    url.pathname = pathname.replace(/^\/aura/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  if (!AURA_HOSTS.has(host)) return NextResponse.next();

  // Canonicalise the prefixed form so one page has one address on the subdomain.
  if (pathname === "/aura" || pathname.startsWith("/aura/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/aura/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  // Static files in /public must not be rewritten, or /aura-logo.png would
  // become /aura/aura-logo.png and 404.
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/aura" : `/aura${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
