"use client";

import { useEffect, useRef, useState } from "react";
import { Link2 } from "lucide-react";
import { copyTextToClipboard } from "./clipboard";

/**
 * Anchor control beside a section heading. The anchor href still works
 * without JavaScript; with JavaScript it scrolls smoothly (respecting
 * reduced-motion), updates the hash and copies the section's absolute URL.
 */
export function SectionAnchorCopy({ id, label }: { id: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    window.history.replaceState(null, "", `#${id}`);
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <span className="inline-flex shrink-0 items-center gap-2 print:hidden">
      <span
        aria-live="polite"
        className="font-mono text-[9px] uppercase tracking-[0.14em] text-red"
      >
        {copied ? "Tersalin" : ""}
      </span>
      <a
        href={`#${id}`}
        onClick={handleClick}
        title="Tautan langsung ke bagian ini — klik untuk menyalin"
        aria-label={`Tautan langsung ke bagian ${label}; klik untuk menyalin URL bagian`}
        className="flex h-8 w-8 items-center justify-center border border-ink/25 bg-ivory text-muted transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
      >
        <Link2 size={14} strokeWidth={1.75} aria-hidden />
      </a>
    </span>
  );
}
