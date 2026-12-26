import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { photos } from "@/data/photos";
import { getArchiveStats } from "@/data/stats";
import { formatProduction, getVehicleBySlug } from "@/data/vehicles";

const heroSlug = "toyota-starlet-gt-turbo";

export function HeroSection() {
  const vehicle = getVehicleBySlug(heroSlug);
  if (!vehicle) return null;
  const stats = getArchiveStats();
  const featuredPhoto = photos[heroSlug]?.hero;

  return (
    <section className="relative overflow-hidden border-b border-ink/15">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] border-l border-ink/10 bp-paper-grid lg:block"
      />
      <div className="relative mx-auto max-w-[1600px] px-5 pb-16 pt-6 sm:px-8 lg:px-12 lg:pb-24 lg:pt-8 xl:px-16">
        {/* Technical header strip */}
        <div className="flex items-center justify-between gap-4 border-b border-ink/20 pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-[10.5px]">
          <span className="flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 bg-red" />
            Vol. 01 — Edisi 2026
          </span>
          <span className="hidden font-jp tracking-[0.42em] sm:inline">自動車アーカイブ</span>
          <span>
            Arsip No. <span className="text-ink">{vehicle.archiveNumber}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-16 xl:gap-10">
          {/* Editorial copy */}
          <div className="relative z-10 flex flex-col justify-center lg:col-span-6 xl:col-span-5">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink sm:text-[11px]">
                <span aria-hidden className="inline-block h-2 w-2 bg-red" />
                Automotive Collection / Est. 2026
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-7 font-display text-[clamp(3.05rem,8.6vw,7rem)] font-bold uppercase leading-[0.86] tracking-[-0.018em] text-ink lg:text-[clamp(3.6rem,6.1vw,6.4rem)]">
                The Golden
                <br />
                Age of
                <br />
                <span className="relative inline-block">
                  Automobiles
                  <span aria-hidden className="text-red">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-[30rem] text-[15px] leading-[1.75] text-ink/80 sm:text-base">
                Arsip digital untuk kendaraan yang mengubah cara dunia memandang kecepatan, bentuk,
                dan rekayasa. Sejarah, spesifikasi terverifikasi, dan foto berlisensi — disusun
                seperti lembar katalog museum.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href="/collection" className="btn-square group">
                  Jelajahi Koleksi
                  <ArrowRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link href="/about" className="link-editorial font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
                  Filosofi Arsip
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <dl className="mt-12 grid max-w-md grid-cols-3 border-t border-ink/20 pt-5">
                {[
                  { k: "Kendaraan", v: String(stats.vehicles).padStart(2, "0") },
                  { k: "Negara", v: String(stats.countries).padStart(2, "0") },
                  { k: "Dekade", v: String(stats.decades).padStart(2, "0") },
                ].map((item, i) => (
                  <div
                    key={item.k}
                    className={`flex flex-col-reverse gap-1 ${i > 0 ? "border-l border-ink/15 pl-5" : ""}`}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{item.k}</dt>
                    <dd className="font-display text-[34px] font-semibold leading-none text-ink">{item.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Featured vehicle plate */}
          <div className="relative lg:col-span-6 xl:col-span-6 xl:col-start-7">
            <span
              aria-hidden
              className="text-vertical absolute -right-7 top-6 hidden font-jp text-[10.5px] tracking-[0.45em] text-muted/80 xl:block"
            >
              技術資料 ・ 自動車アーカイブ ・ 保存版
            </span>

            <Reveal delay={0.1} y={26}>
              <figure className="relative">
                <div className="relative border border-ink/25 bg-ivory p-2 sm:p-3">
                  <div className="relative">
                    <ParallaxImage
                      src={vehicle.heroImage}
                      alt={`${vehicle.manufacturer} ${vehicle.model} putih, tampak depan tiga perempat`}
                      priority
                      sizes="(max-width: 1024px) 100vw, 52vw"
                      className="aspect-[4/3] sm:aspect-[16/11]"
                      position="50% 55%"
                      strength={4}
                    />
                    <div className="crop-marks pointer-events-none absolute inset-0 z-10 text-ivory" />
                    <span className="pointer-events-none absolute left-4 top-4 z-10 bg-paper/95 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                      Plate 01 — Featured Archive
                    </span>
                    <span className="pointer-events-none absolute right-4 top-4 z-10 hidden -rotate-3 sm:block">
                      <span className="stamp bg-paper/90 px-4 py-2 text-[9px] text-red">
                        Arsip Terverifikasi
                        <br />
                        <span className="tracking-[0.3em]">Provenance · 2026</span>
                      </span>
                    </span>
                    <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/90">
                      <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                      {vehicle.country} · {vehicle.countryCode}
                    </div>
                  </div>
                </div>

                {/* Overlapping archive caption card */}
                <figcaption className="relative z-20 mx-3 -mt-px border border-ink/20 bg-paper p-5 sm:mx-6 sm:-mt-14 sm:ml-8 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        Kendaraan Sorotan · {vehicle.modelCode}
                      </p>
                      <p className="mt-2 font-display text-[clamp(1.8rem,3vw,2.5rem)] font-semibold uppercase leading-none text-ink">
                        {vehicle.manufacturer}{" "}
                        <span className="text-red">{vehicle.model}</span>
                      </p>
                    </div>
                    <Link
                      href={`/vehicles/${vehicle.slug}`}
                      className="group inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                    >
                      Lihat Arsip
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-ink/15 pt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] sm:grid-cols-4">
                    <div>
                      <dt className="text-muted">Tahun Produksi</dt>
                      <dd className="mt-1 text-ink">{formatProduction(vehicle)}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Pabrikan</dt>
                      <dd className="mt-1 text-ink">{vehicle.manufacturer}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Kode Model</dt>
                      <dd className="mt-1 text-ink">{vehicle.modelCode}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">No. Arsip</dt>
                      <dd className="mt-1 text-red">{vehicle.archiveNumber}</dd>
                    </div>
                  </dl>
                  {featuredPhoto && (
                    <p className="mt-5 font-mono text-[9.5px] leading-relaxed tracking-[0.06em] text-muted">
                      Foto: {featuredPhoto.author} · {featuredPhoto.license} ·{" "}
                      <Link
                        href={`/credits#${heroSlug}`}
                        className="underline decoration-ink/25 underline-offset-4 transition-colors hover:text-red"
                      >
                        Wikimedia Commons
                      </Link>
                    </p>
                  )}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.25}>
              <a
                href="#koleksi"
                className="mt-10 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink lg:inline-flex"
              >
                <span className="flex h-8 w-8 items-center justify-center border border-ink/25">
                  <ArrowDown size={13} strokeWidth={1.75} aria-hidden />
                </span>
                Gulir ke koleksi
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      {/* faint oversized index mark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.18em] left-[-0.03em] hidden select-none font-display text-[22vw] font-bold leading-none tracking-[-0.04em] text-ink/[0.035] lg:block"
      >
        STARLET
      </span>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute right-[8%] top-[14%] hidden font-mono text-[10px] tracking-[0.3em] text-ink/25 xl:block">
          + 35°41′N 139°41′E
        </span>
      </div>
    </section>
  );
}
