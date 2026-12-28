"use client";

import { useEffect, useRef, useState } from "react";
import { Link2, Printer, Share2 } from "lucide-react";
import { copyTextToClipboard } from "./clipboard";

const actionClass =
  "inline-flex h-9 items-center gap-2 border border-ink/30 bg-ivory px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory disabled:cursor-default disabled:opacity-70";

/**
 * Share, copy-link and print controls for an article. Every control performs
 * a real action: Web Share where supported (otherwise copying the URL),
 * clipboard copy with a legacy fallback, and the browser print dialog.
 */
export function ArticleActions({ title }: { title: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const announce = (text: string) => {
    setMessage(text);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setMessage(null), 3600);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    const ok = await copyTextToClipboard(url);
    announce(
      ok
        ? "Tautan berkas disalin — tempelkan untuk membagikannya."
        : "Menu bagikan tidak tersedia dan tautan tidak dapat disalin otomatis.",
    );
  };

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(window.location.href);
    announce(
      ok
        ? "Tautan berkas disalin."
        : "Tautan tidak dapat disalin otomatis — salin dari bilah alamat peramban.",
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mt-8 print:hidden">
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" onClick={handleShare} className={actionClass}>
          <Share2 size={13} strokeWidth={1.75} aria-hidden />
          Bagikan
        </button>
        <button type="button" onClick={handleCopy} className={actionClass}>
          <Link2 size={13} strokeWidth={1.75} aria-hidden />
          Salin tautan
        </button>
        <button type="button" onClick={handlePrint} className={actionClass}>
          <Printer size={13} strokeWidth={1.75} aria-hidden />
          Cetak
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className="mt-2 min-h-[1.1rem] font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-red"
      >
        {message}
      </p>
    </div>
  );
}
