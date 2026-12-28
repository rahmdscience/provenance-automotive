"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";

const links = [
  { href: "/", label: "Home", jp: "ホーム" },
  { href: "/collection", label: "Collection", jp: "コレクション" },
  { href: "/categories", label: "Categories", jp: "カテゴリー" },
  { href: "/under-the-hood", label: "Under the Hood", jp: "機構編" },
  { href: "/about", label: "About", jp: "概要" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/15 bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12 xl:px-16">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="PROVENANCE — kembali ke beranda"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center bg-ink font-display text-[20px] font-semibold leading-none text-ivory transition-colors group-hover:bg-red"
          >
            PR
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[18px] font-semibold uppercase leading-none tracking-[0.09em] text-ink">
              Provenance
            </span>
            <span className="mt-1 font-jp text-[9px] leading-none tracking-[0.32em] text-muted">
              自動車アーカイブ
            </span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 font-mono text-[12px] uppercase tracking-[0.18em] transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-[3px] left-0 h-[2px] bg-red transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/collection?focus=search"
            aria-label="Cari kendaraan di koleksi"
            className="group flex h-9 items-center gap-2 border border-ink/30 px-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <Search size={15} strokeWidth={1.75} aria-hidden />
            <span className="hidden sm:inline">Cari</span>
          </Link>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center border border-ink/30 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="menu-mobile"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-ink/15 bg-ivory lg:hidden"
          >
            <nav aria-label="Navigasi mobile" className="px-5 pb-6 pt-2 sm:px-8">
              <ul>
                {links.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href} className="border-b border-ink/12">
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="flex items-baseline justify-between gap-4 py-4"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
                            0{i + 1}
                          </span>
                          <span
                            className={`font-display text-[30px] font-semibold uppercase leading-none tracking-[0.02em] ${
                              active ? "text-red" : "text-ink"
                            }`}
                          >
                            {link.label}
                          </span>
                        </span>
                        <span className="font-jp text-[10px] tracking-[0.25em] text-muted">
                          {link.jp}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/collection?focus=search"
                onClick={() => setOpen(false)}
                className="mt-5 flex items-center justify-center gap-2 border border-ink px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
              >
                <Search size={15} aria-hidden />
                Cari di koleksi
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
