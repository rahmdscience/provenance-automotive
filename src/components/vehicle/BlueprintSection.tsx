"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Expand, Info, MoveHorizontal, X } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { DetailHeading } from "./DetailHeading";

const GAMTEK_WIDTHS = [800, 1280, 1920] as const;
const INLINE_SIZES =
  "(min-width: 1600px) 1472px, (min-width: 1024px) calc(100vw - 96px), calc(100vw - 40px)";
const LIGHTBOX_SIZES = "(min-width: 1024px) 1600px, 1120px";

function buildSrcSet(base: string, ext: "avif" | "webp") {
  return GAMTEK_WIDTHS.map((width) => `${base}-${width}.${ext} ${width}w`).join(", ");
}

interface BlueprintSectionProps {
  vehicle: Vehicle;
}

export function BlueprintSection({ vehicle }: BlueprintSectionProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const base = vehicle.gamtekImage;
  const s = vehicle.specifications;
  const title = `${vehicle.manufacturer} ${vehicle.model}`;
  const alt = `${title} (${vehicle.modelCode}) — gambar teknik empat tampak: depan, belakang, samping, dan atas, dengan anotasi dimensi.`;

  const dims = [
    { label: "Panjang", value: s.length },
    { label: "Lebar", value: s.width },
    { label: "Tinggi", value: s.height },
    { label: "Sumbu Roda", value: s.wheelbase },
  ];

  const close = useCallback(() => setOpen(false), []);

  // While the lightbox is open: lock body scroll, handle Esc + focus trap, restore focus on close.
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.dataset.scrollLocked;
    document.body.dataset.scrollLocked = "true";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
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
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (current === first || !root.contains(current)) {
            event.preventDefault();
            last.focus();
          }
        } else if (current === last) {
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
      trigger?.focus({ preventScroll: true });
    };
  }, [open, close]);

  return (
    <section
      id="blueprint"
      className="bp-surface relative scroll-mt-[116px] overflow-hidden border-b border-ivory/10"
    >
      <span
        aria-hidden
        className="text-vertical pointer-events-none absolute right-5 top-24 hidden font-jp text-[10px] tracking-[0.5em] text-ivory/30 lg:block"
      >
        技術資料 ・ 図面 ・ 四面図
      </span>

      <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <DetailHeading
          light
          index="04"
          kicker="Gambar Teknik / Technical Drawing"
          title="Empat Tampak, Satu Lembar."
          jp="図面 ・ 四面図"
          description="Lembar gambar teknik arsip: empat pandangan ortografis kendaraan beserta dimensi utamanya. Klik gambar untuk membuka tampilan layar penuh dan membaca anotasinya dengan jelas."
        />

        {/* Plate panel */}
        <div className="bp-panel mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/15 px-4 py-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/55 sm:px-6">
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="h-1.5 w-1.5 bg-red" />
              {vehicle.manufacturer} {vehicle.model} · {vehicle.modelCode}
            </span>
            <span className="flex items-center gap-2 text-ivory/55">
              <Expand size={13} strokeWidth={1.75} aria-hidden />
              Klik gambar untuk memperbesar
            </span>
          </div>

          <div className="p-3 sm:p-6">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Perbesar gambar teknik ${title} dalam layar penuh`}
              aria-haspopup="dialog"
              className="group relative block w-full cursor-zoom-in overflow-hidden border border-ivory/15 bg-[#fbfaf6] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-red"
            >
              <picture>
                <source type="image/avif" srcSet={buildSrcSet(base, "avif")} sizes={INLINE_SIZES} />
                <source type="image/webp" srcSet={buildSrcSet(base, "webp")} sizes={INLINE_SIZES} />
                <img
                  src={`${base}-1920.webp`}
                  width={1920}
                  height={1080}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </picture>
              <span
                aria-hidden
                className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-2 border border-ivory/40 bg-navy-deep/90 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand size={12} strokeWidth={1.75} />
                Perbesar
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-ivory/15 px-4 py-5 sm:px-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/45">
                Gambar Teknik · Empat Tampak
              </p>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-ivory/80">
                Tampak depan, belakang, samping, dan atas {title} dalam satu lembar, lengkap dengan
                anotasi panjang, lebar, tinggi, dan sumbu roda.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:col-span-6">
              {dims.map((d) => (
                <div key={d.label} className="border-l border-ivory/20 pl-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-ivory/45">
                    {d.label}
                  </dt>
                  <dd
                    className={`mt-1 font-mono text-[11.5px] tracking-[0.04em] ${
                      d.value === "Not available" ? "text-ivory/45" : "text-ivory"
                    }`}
                  >
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 flex flex-col gap-4 border border-ivory/25 bg-navy-deep/70 p-5 sm:flex-row sm:items-start sm:p-6">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ivory/30 text-sand"
          >
            <Info size={16} strokeWidth={1.75} />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory">
              Catatan gambar — mohon dibaca
            </p>
            <p className="mt-2 max-w-4xl text-[13.5px] leading-relaxed text-ivory/75">
              <strong className="font-semibold text-ivory">
                Arsip gambar teknik — bukan blueprint pabrikan asli.
              </strong>{" "}
              Lembar empat tampak ini adalah gambar arsip yang disajikan di PROVENANCE. Gambar bukan
              hasil pindaian dokumen teknik pabrikan, bukan skala teknik resmi, dan tidak boleh
              dipakai sebagai acuan restorasi atau rekayasa. Angka dimensi mengikuti lembar
              spesifikasi di atas, dengan satuan milimeter (mm).
            </p>
          </div>
        </div>
      </div>

      {/* Fullscreen lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="gamtek-lightbox"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Gambar teknik layar penuh — ${title}`}
            initial={{ opacity: 0 }}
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
                  Gambar Teknik · {title} · {vehicle.archiveNumber}
                </span>
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="inline-flex h-10 shrink-0 items-center gap-2 border border-ivory/35 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-navy-deep"
              >
                <X size={15} strokeWidth={1.75} aria-hidden />
                <span className="hidden sm:inline">Tutup</span>
                <span className="sr-only sm:hidden">Tutup gambar teknik</span>
              </button>
            </div>

            {/* Scrollable stage: fixed readable width on small screens, fit-to-screen on desktop */}
            <div className="min-h-0 flex-1 overflow-auto bg-navy-deep p-3 sm:p-6">
              <motion.figure
                initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto w-[1120px] max-w-none lg:w-full lg:max-w-[1600px]"
              >
                <picture>
                  <source
                    type="image/avif"
                    srcSet={buildSrcSet(base, "avif")}
                    sizes={LIGHTBOX_SIZES}
                  />
                  <source
                    type="image/webp"
                    srcSet={buildSrcSet(base, "webp")}
                    sizes={LIGHTBOX_SIZES}
                  />
                  <img
                    src={`${base}-1920.webp`}
                    width={1920}
                    height={1080}
                    alt={alt}
                    loading="eager"
                    decoding="async"
                    className="block h-auto w-full border border-ivory/15 bg-[#fbfaf6]"
                  />
                </picture>
              </motion.figure>
            </div>

            {/* Bottom bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ivory/20 px-4 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ivory/60 sm:px-6">
              <span>
                Panjang {s.length} · Lebar {s.width} · Tinggi {s.height} · Sumbu Roda{" "}
                {s.wheelbase}
              </span>
              <span className="inline-flex items-center gap-2">
                <MoveHorizontal size={13} strokeWidth={1.75} aria-hidden />
                <span className="lg:hidden">Geser untuk menjelajah · </span>
                Esc untuk menutup
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
