"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Ringkasan", exact: true },
  { href: "/admin/articles", label: "Artikel", exact: false },
  { href: "/admin/media", label: "Media", exact: false },
  { href: "/admin/categories", label: "Kategori", exact: false },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navigasi Meja Editorial" className="flex flex-wrap items-center gap-x-1 gap-y-1">
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
              active ? "bg-ink text-ivory" : "text-ink/70 hover:bg-ink/8 hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
