"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info, MoveHorizontal } from "lucide-react";
import type { BlueprintView, Vehicle } from "@/data/vehicles";
import { BlueprintPlate } from "./BlueprintPlate";
import { DetailHeading } from "./DetailHeading";

interface BlueprintSectionProps {
  vehicle: Vehicle;
}

export function BlueprintSection({ vehicle }: BlueprintSectionProps) {
  const views = vehicle.blueprintImages;
  const [activeView, setActiveView] = useState<BlueprintView>(views[0]?.view ?? "side");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const reduceMotion = useReducedMotion();

  const active = views.find((v) => v.view === activeView) ?? views[0];
  if (!active) return null;
  const s = vehicle.specifications;

  const dims = [
    { label: "Panjang", value: s.length },
    { label: "Lebar", value: s.width },
    { label: "Tinggi", value: s.height },
    { label: "Sumbu Roda", value: s.wheelbase },
  ];

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % views.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + views.length) % views.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = views.length - 1;
    if (next < 0) return;
    event.preventDefault();
    const target = views[next];
    setActiveView(target.view);
    tabRefs.current[target.view]?.focus();
  };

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
          kicker="Ilustrasi Teknis / Technical Plates"
          title="Empat Tampak, Satu Kendaraan."
          jp="図面 ・ 四面図"
          description="Pelat ilustrasi arsip: empat pandangan ortografis yang digambar ulang secara digital dari data dimensi pada lembar spesifikasi. Pilih tampak di bawah untuk mengganti pelat."
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Pilih tampak ilustrasi teknis"
          className="mt-12 grid grid-cols-2 border-l border-t border-ivory/20 sm:grid-cols-4"
        >
          {views.map((asset, index) => {
            const selected = asset.view === activeView;
            return (
              <button
                key={asset.view}
                ref={(node) => {
                  tabRefs.current[asset.view] = node;
                }}
                type="button"
                role="tab"
                id={`bp-tab-${asset.view}`}
                aria-selected={selected}
                aria-controls={`bp-panel-${asset.view}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveView(asset.view)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                className={`group relative flex flex-col items-start gap-2 border-b border-r border-ivory/20 px-4 py-4 text-left transition-colors sm:px-5 sm:py-5 ${
                  selected
                    ? "bg-ivory text-navy-deep"
                    : "bg-navy-deep/40 text-ivory/75 hover:bg-navy hover:text-ivory"
                }`}
              >
                <span
                  className={`flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] ${
                    selected ? "text-navy-deep/70" : "text-ivory/45"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`inline-block h-1.5 w-1.5 ${selected ? "bg-red" : "bg-ivory/30"}`}
                  />
                  Plate {String(index + 1).padStart(2, "0")} / {String(views.length).padStart(2, "0")}
                </span>
                <span className="flex w-full flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-display text-[clamp(1.15rem,1.9vw,1.5rem)] font-semibold uppercase leading-none tracking-[0.01em]">
                    {asset.labelId}
                  </span>
                  <span
                    className={`font-jp text-[9.5px] tracking-[0.24em] ${
                      selected ? "text-navy-deep/60" : "text-ivory/45"
                    }`}
                    aria-hidden
                  >
                    {asset.label}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
                    selected ? "bg-red" : "bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Plate panel */}
        <div
          role="tabpanel"
          id={`bp-panel-${active.view}`}
          aria-labelledby={`bp-tab-${active.view}`}
          tabIndex={0}
          className="bp-panel mt-0 focus-visible:outline-ivory"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/15 px-4 py-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/55 sm:px-6">
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="h-1.5 w-1.5 bg-red" />
              {vehicle.manufacturer} {vehicle.model} · {vehicle.modelCode}
            </span>
            <span className="hidden items-center gap-2 text-ivory/40 sm:flex">
              <MoveHorizontal size={13} strokeWidth={1.75} aria-hidden />
              Geser untuk menjelajah
            </span>
          </div>

          <div className="no-scrollbar overflow-x-auto">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.view}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="px-1 py-4 sm:px-4 sm:py-6"
              >
                <BlueprintPlate view={active.view} shape={vehicle.blueprintShape} dims={s} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-ivory/15 px-4 py-5 sm:px-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/45">
                {active.label} · {active.labelId}
              </p>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-ivory/80">
                {active.caption}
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
              Catatan ilustrasi — mohon dibaca
            </p>
            <p className="mt-2 max-w-4xl text-[13.5px] leading-relaxed text-ivory/75">
              <strong className="font-semibold text-ivory">
                Arsip ilustrasi teknis — bukan blueprint pabrik asli.
              </strong>{" "}
              Keempat pelat di atas adalah gambar vektor yang dibuat ulang untuk PROVENANCE
              berdasarkan data dimensi dan proporsi umum kendaraan. Pelat ini bukan hasil pindaian
              dokumen teknik pabrikan, bukan skala teknik resmi, dan tidak boleh dipakai sebagai
              acuan restorasi atau rekayasa. Angka dimensi mengikuti lembar spesifikasi di atas, di
              mana satuan milimeter (mm) digunakan secara konsisten.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
