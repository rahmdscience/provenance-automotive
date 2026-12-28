import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface KnowledgeCrumb {
  label: string;
  href?: string;
}

/** Shared breadcrumb trail for the UNDER THE HOOD archive routes. */
export function KnowledgeBreadcrumbs({ items }: { items: KnowledgeCrumb[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
    >
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
            {index > 0 && <ChevronRight size={12} strokeWidth={1.75} aria-hidden />}
            {item.href && !last ? (
              <Link href={item.href} className="transition-colors hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span aria-current={last ? "page" : undefined} className={last ? "text-ink" : undefined}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
