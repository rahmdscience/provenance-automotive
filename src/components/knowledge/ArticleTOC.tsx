"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ListTree } from "lucide-react";

export interface ArticleTocItem {
  id: string;
  index: string;
  /** English editorial label from the section kicker (`THE CONCEPT`). */
  label: string;
  /** Reader-facing section heading, shown as “sedang dibaca” context. */
  heading: string;
}

/**
 * Article table of contents. Desktop: sticky sidebar with scroll-spy active
 * state. Mobile: collapsible disclosure above the article body.
 */
export function ArticleTOC({ items }: { items: ArticleTocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = 160;
      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) current = section.id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = sections[sections.length - 1].id;
      }
      setActiveId((previous) => (previous === current ? previous : current));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items]);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <>
      {/* Mobile disclosure */}
      <div className="lg:hidden print:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-controls={mobileOpen ? "toc-mobile-panel" : undefined}
          className="flex w-full items-center justify-between gap-4 border border-ink/25 bg-ivory px-4 py-3.5 text-left transition-colors hover:border-ink/50"
        >
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
            <ListTree size={14} strokeWidth={1.75} aria-hidden />
            Daftar Isi
            <span className="text-muted">· {items.length} bagian</span>
          </span>
          <ChevronDown
            size={16}
            strokeWidth={1.75}
            aria-hidden
            className={`shrink-0 text-muted transition-transform duration-200 ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {mobileOpen && (
          <ol
            id="toc-mobile-panel"
            className="border border-t-0 border-ink/25 bg-ivory px-4 py-1.5"
          >
            {items.map((item) => (
              <li key={item.id} className="border-b border-ink/10 last:border-b-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  aria-current={activeId === item.id ? "location" : undefined}
                  className={`flex items-baseline gap-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    activeId === item.id ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="text-red">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Desktop sticky sidebar */}
      <nav aria-label="Daftar isi berkas" className="hidden lg:block print:hidden">
        <p className="flex items-center gap-2 border-b border-ink/20 pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
          <ListTree size={14} strokeWidth={1.75} aria-hidden />
          Isi Berkas
        </p>
        <ol className="mt-1">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id} className="border-b border-ink/12">
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  title={item.heading}
                  className={`group flex items-baseline gap-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className={active ? "text-red" : "text-muted/60"}>{item.index}</span>
                  <span className="flex-1">{item.label}</span>
                  <span
                    aria-hidden
                    className={`mt-0.5 inline-block h-1.5 w-1.5 shrink-0 ${
                      active ? "bg-red" : "bg-transparent"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ol>
        {activeItem && (
          <div aria-live="polite" className="mt-5 border-t border-ink/20 pt-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              Sedang dibaca
            </p>
            <p className="mt-1.5 text-[13px] font-medium leading-snug text-ink">
              {activeItem.heading}
            </p>
          </div>
        )}
      </nav>
    </>
  );
}
