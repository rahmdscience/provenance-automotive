import { NextResponse, type NextRequest } from "next/server";
import { vehicles } from "@/data/vehicles";

const knownSlugs = new Set(vehicles.map((vehicle) => vehicle.slug));

/**
 * Archive-route guard for /vehicles/<slug>.
 *
 * The vehicle page is a partially prerendered route (static shell + streamed
 * params), so an unknown slug would first stream the shell with HTTP 200
 * before `notFound()` could react. Rewriting unknown slugs to a path that has
 * no route makes Next.js answer with a deterministic, real 404 (the editorial
 * not-found page) on every request — cold or warm — while the URL stays put.
 */
export function proxy(request: NextRequest) {
  const match = /^\/vehicles\/([^/]+)\/?$/.exec(request.nextUrl.pathname);
  if (!match) return NextResponse.next();

  let slug = match[1];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    /* malformed escape — treat the raw segment as the slug */
  }
  if (knownSlugs.has(slug)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/arsip-tidak-ditemukan";
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/vehicles/:path*"],
};
