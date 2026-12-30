"use client";

import { usePathname } from "next/navigation";
import { creator } from "@/data/creator";
import { SiteFooter } from "./SiteFooter";
import { SiteNavbar } from "./SiteNavbar";

/**
 * Public site chrome. The editorial desk under `/admin` is a separate working
 * surface, so the archive navbar, footer and margin watermark are hidden there.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdmin) {
    return <main id="konten" className="flex min-h-dvh flex-1 flex-col">{children}</main>;
  }

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:tracking-[0.16em] focus:text-ivory focus:uppercase"
      >
        Langsung ke konten
      </a>
      <SiteNavbar />
      <main id="konten" className="flex-1">
        {children}
      </main>
      <SiteFooter />

      {/* Watermark tepi kiri: tanda pembuat arsip (desktop lebar) */}
      <p
        aria-hidden="true"
        title={`${creator.name} — ${creator.role}`}
        className="text-vertical pointer-events-none fixed left-1.5 top-1/2 z-30 hidden -translate-y-1/2 select-none whitespace-nowrap font-mono text-[8.5px] uppercase tracking-[0.42em] text-ink/35 mix-blend-multiply xl:block"
      >
        {creator.name} · Pembuat &amp; Kurator · Provenance 2026
      </p>
    </>
  );
}
