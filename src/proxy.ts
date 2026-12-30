import { NextResponse, type NextRequest } from "next/server";
import { knowledgeCategories } from "@/data/under-the-hood/categories";
import { vehicles } from "@/data/vehicles";
import { isPublishedKnowledgeSlug } from "@/lib/cms/public-check";
import { ADMIN_COOKIE, verifyAdminSessionToken } from "@/lib/cms/session-token";

const vehicleSlugs = new Set(vehicles.map((vehicle) => vehicle.slug));
const categorySlugs = new Set(knowledgeCategories.map((category) => category.slug));

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    /* malformed escape — treat the raw segment as the slug */
    return segment;
  }
}

function rewriteToNotFound(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/arsip-tidak-ditemukan";
  url.search = "";
  return NextResponse.rewrite(url);
}

/**
 * Archive-route guard for /vehicles/<slug> and the UNDER THE HOOD routes.
 *
 * The vehicle page is a partially prerendered route (static shell + streamed
 * params), so an unknown slug would first stream the shell with HTTP 200
 * before `notFound()` could react. The knowledge routes use the same guard so
 * unknown article slugs, unpublished drafts, unknown category slugs and
 * sub-paths under a category answer with a deterministic, real 404 status —
 * while the URL stays put.
 *
 * Article slugs come from the CMS overlay (D1 in production, local store in
 * development), so newly published files are reachable immediately and drafts
 * or scheduled-future files never are.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin desk: redirect unauthenticated requests before any admin HTML streams.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === "/admin/login") return NextResponse.next();
    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    let session = null;
    if (token) {
      try {
        session = await verifyAdminSessionToken(token);
      } catch {
        session = null;
      }
    }
    if (session) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  const vehicleMatch = /^\/vehicles\/([^/]+)\/?$/.exec(pathname);
  if (vehicleMatch) {
    if (vehicleSlugs.has(decodeSegment(vehicleMatch[1]))) return NextResponse.next();
    return rewriteToNotFound(request);
  }

  if (!pathname.startsWith("/under-the-hood")) return NextResponse.next();

  // Valid fixed paths: the archive index and the category directory.
  if (/^\/under-the-hood\/?$/.test(pathname) || /^\/under-the-hood\/category\/?$/.test(pathname)) {
    return NextResponse.next();
  }

  const categoryMatch = /^\/under-the-hood\/category\/([^/]+)\/?$/.exec(pathname);
  if (categoryMatch) {
    if (categorySlugs.has(decodeSegment(categoryMatch[1]))) return NextResponse.next();
    return rewriteToNotFound(request);
  }

  const articleMatch = /^\/under-the-hood\/([^/]+)\/?$/.exec(pathname);
  if (articleMatch) {
    let published = false;
    try {
      published = await isPublishedKnowledgeSlug(decodeSegment(articleMatch[1]));
    } catch (error) {
      console.error("[proxy] gagal memeriksa slug artikel:", error);
      published = false;
    }
    if (published) return NextResponse.next();
    return rewriteToNotFound(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/vehicles/:path*", "/under-the-hood/:path*", "/admin/:path*"],
};
