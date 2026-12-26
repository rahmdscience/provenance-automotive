"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { Photo } from "@/data/photos";
import type { Vehicle } from "@/data/vehicles";
import { DetailHeading } from "./DetailHeading";

interface GalleryItem extends Photo {
  label: string;
}

interface GalleryLightboxProps {
  vehicle: Vehicle;
  heroPhoto?: Photo;
}

export function GalleryLightbox({ vehicle, heroPhoto }: GalleryLightboxProps) {
  const items: GalleryItem[] = [
    ...(heroPhoto ? [{ ...heroPhoto, label: "Foto Utama" }] : []),
    ...vehicle.gallery.map((photo, i) => ({
      ...photo,
      label: `Arsip Foto ${String(i + 1).padStart(2, "0")}`,
    })),
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTrigger = useRef<number>(0);

  const total = items.length;
  const open = openIndex !== null;
  const active = openIndex !== null ? items[openIndex] : null;

  const openAt = (i: number) => {
    lastTrigger.current = i;
    setOpenIndex(i);
  };

  const close = useCallback(() => setOpenIndex(null), []);

  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + dir + total) % total;
      }),
    [total],
  );

  // While open: lock body scroll, wire keyboard controls + focus trap, restore focus on close.
  useEffect(() => {
    if (!open) return;
    const triggerNodes = triggerRefs.current;
    const previousOverflow = document.body.dataset.scrollLocked;
    document.body.dataset.scrollLocked = "true";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key === "Tab") {
        const root = dialogRef.current;
        if (!root) return;
        const focusables = Array.from(
          root.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        const current = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (current === first || !root.contains(current)) {
            event.preventDefault();
            lastEl.focus();
          }
        } else if (current === lastEl) {
          event.preventDefault();
          first.focus();
        } else if (current === null || !root.contains(current)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (previousOverflow === undefined) delete document.body.dataset.scrollLocked;
      else document.body.dataset.scrollLocked = previousOverflow;
      triggerNodes[lastTrigger.current]?.focus({ preventScroll: true });
    };
  }, [open, close, step]);

  const remaining = Math.max(0, total - 2);
  const widenLastTwo = remaining % 3 === 2;

  const tileClass = (i: number) => {
    if (i === 0 || i === 1) {
      return `${i === 0 ? "md:col-span-8" : "md:col-span-4"} h-[260px] sm:h-[400px] md:h-[520px] lg:h-[600px]`;
    }
    const isLastTwo = widenLastTwo && i >= total - 2;
    return `${isLastTwo ? "md:col-span-6" : "md:col-span-4"} aspect-[4/3]`;
  };

  return (
    <section id="galeri" className="scroll-mt-[116px] border-b border-ink/15 bg-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <DetailHeading
            index="06"
            kicker="Galeri / Photo Archive"
            title="Berkas Fotografi"
            jp="写真資料 ・ 保管"
            description="Seluruh foto berasal dari Wikimedia Commons dengan lisensi terbuka. Klik foto untuk membuka tampilan layar penuh; nama fotografer, lisensi, dan tautan berkas asli tercantum di dalamnya."
            className="pb-0"
          />
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span className="flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 bg-red" />
            {String(total).padStart(2, "0")} foto terkurasi
          </span>
          <span>{vehicle.manufacturer} {vehicle.model} · {vehicle.archiveNumber}</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
          {items.map((item, i) => (
            <Reveal
              key={item.src}
              delay={Math.min((i % 3) * 0.06, 0.18)}
              y={14}
              className={tileClass(i)}
            >
              <button
                ref={(node) => {
                  triggerRefs.current[i] = node;
                }}
                type="button"
                onClick={() => openAt(i)}
                aria-label={`Buka foto ${i + 1} dari ${total} dalam layar penuh: ${item.caption}`}
                className="group relative block h-full w-full overflow-hidden border border-ink/20 bg-sand/25 text-left"
              >
                <Image
                  src={item.src}
                  alt={`${vehicle.manufacturer} ${vehicle.model} — ${item.caption}`}
                  fill
                  sizes={i < 2 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                  className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent"
                />
                <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-2 bg-paper/95 px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {item.label}
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-ivory/50 bg-ink/40 text-ivory opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand size={14} strokeWidth={1.75} />
                </span>
                <span className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-4">
                  <span className="line-clamp-2 max-w-[36rem] text-[13px] font-medium leading-snug text-ivory">
                    {item.caption}
                  </span>
                  <span
                    aria-hidden
                    className="hidden h-[3px] w-8 shrink-0 bg-red transition-all duration-500 group-hover:w-14 sm:block"
                  />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-muted">
          Kredit lengkap tersedia di dalam penampil layar penuh dan di halaman{" "}
          <a
            href={`/credits#${vehicle.slug}`}
            className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-red hover:decoration-red"
          >
            Kredit & Lisensi
          </a>
          .
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && active && openIndex !== null && (
          <motion.div
            key="lightbox"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Galeri layar penuh — ${vehicle.manufacturer} ${vehicle.model}`}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-[80] flex flex-col bg-navy-deep text-ivory"
          >
            {/* Top bar */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-ivory/20 px-4 py-3 sm:px-6">
              <p className="flex min-w-0 items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/70">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-red" />
                <span className="truncate">
                  Galeri Foto · {vehicle.manufacturer} {vehicle.model}
                </span>
              </p>
              <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                <p
                  aria-live="polite"
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory"
                >
                  <span className="text-sand">{String(openIndex + 1).padStart(2, "0")}</span>
                  <span className="text-ivory/45"> / {String(total).padStart(2, "0")}</span>
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  className="inline-flex h-10 items-center gap-2 border border-ivory/35 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-navy-deep"
                >
                  <X size={15} strokeWidth={1.75} aria-hidden />
                  <span className="hidden sm:inline">Tutup</span>
                  <span className="sr-only sm:hidden">Tutup galeri</span>
                </button>
              </div>
            </div>

            {/* Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-20 sm:py-6">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Foto sebelumnya"
                className="absolute left-2 z-20 flex h-11 w-11 items-center justify-center border border-ivory/35 bg-navy-deep/80 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-navy-deep sm:left-6"
              >
                <ChevronLeft size={20} strokeWidth={1.75} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Foto berikutnya"
                className="absolute right-2 z-20 flex h-11 w-11 items-center justify-center border border-ivory/35 bg-navy-deep/80 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-navy-deep sm:right-6"
              >
                <ChevronRight size={20} strokeWidth={1.75} aria-hidden />
              </button>

              <motion.figure
                key={active.src}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full max-w-[1480px]"
              >
                <Image
                  src={active.src}
                  alt={`${vehicle.manufacturer} ${vehicle.model} — ${active.caption}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </motion.figure>
            </div>

            {/* Caption + credit + strip */}
            <div className="shrink-0 border-t border-ivory/20 bg-navy-deep px-4 pb-4 pt-3 sm:px-6 sm:pb-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
                <div className="min-w-0 max-w-3xl">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-sand">
                    {active.label} · {active.title}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-snug text-ivory">{active.caption}</p>
                  <p className="mt-2 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-ivory/60">
                    Foto: {active.author} · {active.license} · Wikimedia Commons ·{" "}
                    <a
                      href={active.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-ivory underline decoration-ivory/40 underline-offset-4 transition-colors hover:text-sand"
                    >
                      lihat berkas & lisensi asli
                    </a>
                  </p>
                </div>

                <ul
                  aria-label="Pilih foto dalam galeri"
                  className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto pb-1 lg:justify-end"
                >
                  {items.map((item, i) => (
                    <li key={item.src} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(i)}
                        aria-label={`Tampilkan foto ${i + 1}: ${item.caption}`}
                        aria-current={i === openIndex ? "true" : undefined}
                        className={`relative block h-12 w-[72px] overflow-hidden border transition-colors ${
                          i === openIndex
                            ? "border-red"
                            : "border-ivory/20 opacity-60 hover:border-ivory/70 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={item.src}
                          alt=""
                          fill
                          sizes="72px"
                          className="object-cover"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
