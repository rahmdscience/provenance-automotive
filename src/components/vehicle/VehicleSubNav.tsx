"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface SubNavItem {
  id: string;
  index: string;
  label: string;
  jp: string;
}

interface VehicleSubNavProps {
  items: SubNavItem[];
}

export function VehicleSubNav({ items }: VehicleSubNavProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();

  // Keep the active tab visible when the strip overflows (small screens).
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth + 1) return;
    const link = list.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!link) return;
    const listRect = list.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const delta = linkRect.left - listRect.left;
    const target =
      list.scrollLeft + delta - Math.max(0, (list.clientWidth - linkRect.width) / 2);
    list.scrollTo({
      left: Math.max(0, Math.min(target, list.scrollWidth - list.clientWidth)),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active, reduceMotion]);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = 150;
      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) current = section.id;
      }
      // If scrolled to the very bottom, highlight the final section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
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

  return (
    <nav
      aria-label="Bagian dalam arsip kendaraan"
      className="sticky top-[68px] z-40 border-b border-ink/20 bg-paper/95 backdrop-blur-[3px]"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <ol ref={listRef} className="no-scrollbar -mb-px flex items-stretch gap-0 overflow-x-auto">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex items-center gap-2 whitespace-nowrap px-3 py-3.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors first:pl-0 sm:px-4 ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className={isActive ? "text-red" : "text-muted/70"}>{item.index}</span>
                  <span>{item.label}</span>
                  <span className="hidden font-jp text-[9px] tracking-[0.2em] text-muted/70 xl:inline">
                    {item.jp}
                  </span>
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
                      isActive ? "bg-red" : "bg-transparent"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
