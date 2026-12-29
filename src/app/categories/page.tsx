import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { categories } from "@/data/categories";
import { numberWord } from "@/data/format";
import { getArchiveStats, getCategorySummaries } from "@/data/stats";
import { formatProduction, type Vehicle } from "@/data/vehicles";

const archiveStats = getArchiveStats();

export const metadata: Metadata = {
  title: "Kategori Arsip",
  description: `${numberWord(archiveStats.categories)} kategori PROVENANCE: ${categories
    .map((category) => category.name)
    .join(", ")}.`,
  alternates: { canonical: "/categories" },
};

function VehicleRow({ vehicle, index }: { vehicle: Vehicle; index: number }) {
  return (
    <li>
      <Link
        href={`/vehicles/${vehicle.slug}`}
        className="group grid grid-cols-[88px_1fr_auto] items-center gap-4 border-b border-ink/15 py-4 transition-colors hover:bg-ivory/70 sm:grid-cols-[132px_1fr_auto] sm:gap-5"
      >
        <span className="relative block aspect-[4/3] overflow-hidden bg-sand/25">
          <Image
            src={vehicle.heroImage}
            alt=""
            fill
            sizes="132px"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        </span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
            <span className="text-red">{String(index).padStart(2, "0")}</span>
            <span>{formatProduction(vehicle)}</span>
            <span aria-hidden className="h-px w-3 bg-ink/25" />
            <span>{vehicle.countryCode}</span>
            <span className="hidden sm:inline">{vehicle.manufacturer} · {vehicle.modelCode}</span>
          </span>
          <span className="mt-1.5 block truncate font-display text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold uppercase leading-tight text-ink transition-colors duration-300 group-hover:text-red">
            {vehicle.manufacturer} {vehicle.model}
          </span>
          <span className="mt-1 block truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
            {vehicle.archiveNumber} · {vehicle.epithet}
          </span>
        </span>
        <span className="flex items-center gap-3 pr-1">
          <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted md:inline">
            Buka arsip
          </span>
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center border border-ink/25 text-ink transition-all duration-300 group-hover:border-red group-hover:bg-red group-hover:text-ivory"
          >
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function CategoriesPage() {
  const summaries = getCategorySummaries();
  const stats = getArchiveStats();
  const filledCategories = summaries.filter((s) => s.count > 0).length;
  const emptyCategories = stats.categories - filledCategories;

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink/15">
        <div
          aria-hidden
          className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] border-l border-ink/10 lg:block"
        />
        <div className="relative mx-auto max-w-[1600px] px-5 pb-14 pt-6 sm:px-8 lg:px-12 lg:pb-20 xl:px-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Beranda
            </Link>
            <ChevronRight size={12} strokeWidth={1.75} aria-hidden />
            <span className="text-ink">Kategori</span>
          </nav>

          <div className="mt-9 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink">
                <span aria-hidden className="h-2 w-2 bg-red" />
                Indeks Klasifikasi / Category Index
              </p>
              <h1 className="mt-6 font-display text-[clamp(3.2rem,9vw,8rem)] font-bold uppercase leading-[0.84] tracking-[-0.02em] text-ink">
                {numberWord(stats.categories)}
                <br />
                Kategori<span className="text-red">.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-ink/80 sm:text-base">
                Kategori di arsip ini menggambarkan peran dan watak kendaraan, bukan sekadar negara
                asal atau harga. Satu kendaraan dapat tercatat di beberapa kategori sekaligus —{" "}
                <span className="font-medium text-ink">
                  {stats.vehicles} kendaraan
                </span>{" "}
                tersebar dalam {filledCategories} kategori terisi, {emptyCategories} kategori masih
                menunggu akuisisi pertama.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-ink/20 bg-ivory/80">
                <p className="border-b border-ink/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Lompat ke kategori
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2">
                  {summaries.map((summary, i) => {
                    const cat = categories.find((c) => c.id === summary.id);
                    if (!cat) return null;
                    return (
                      <li key={cat.id} className="border-b border-ink/10 sm:odd:border-r">
                        <a
                          href={`#${cat.id}`}
                          className="group flex items-center justify-between gap-3 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80 transition-colors hover:bg-paper hover:text-red"
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-muted transition-colors group-hover:text-red">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {cat.name}
                          </span>
                          <span className={summary.count === 0 ? "text-muted" : "text-ink"}>
                            {summary.count === 0 ? "—" : String(summary.count).padStart(2, "0")}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category blocks */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {summaries.map((summary, i) => {
          const cat = categories.find((c) => c.id === summary.id);
          if (!cat) return null;
          const empty = summary.count === 0;
          const flipped = i % 2 === 1;

          return (
            <section
              key={cat.id}
              id={cat.id}
              aria-labelledby={`cat-title-${cat.id}`}
              className="grid scroll-mt-[100px] grid-cols-1 gap-8 border-t border-ink/20 py-12 first:border-t-0 lg:grid-cols-12 lg:gap-10 lg:py-16"
            >
              {/* Category info */}
              <div
                className={`lg:col-span-4 ${
                  flipped ? "lg:order-2 lg:col-start-9" : "lg:order-1"
                }`}
              >
                <Reveal>
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    <span className="text-red">{String(i + 1).padStart(2, "0")}</span>
                    <span aria-hidden className="h-px w-5 bg-ink/25" />
                    <span>Kode {cat.code}</span>
                    <span aria-hidden className="h-px w-5 bg-ink/25" />
                    <span className="font-jp tracking-[0.24em]">{cat.jp}</span>
                  </div>
                  <h2
                    id={`cat-title-${cat.id}`}
                    className="mt-5 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] font-bold uppercase leading-[0.9] tracking-[-0.012em] text-ink"
                  >
                    {cat.name}
                  </h2>
                  <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
                    {cat.label}
                  </p>
                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/80">{cat.blurb}</p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/20 pt-5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink">
                      {empty ? "00 entri" : `${String(summary.count).padStart(2, "0")} kendaraan`}
                    </p>
                    {empty ? (
                      <span className="stamp -rotate-2 text-[9px] text-red" aria-label="Status: segera">
                        Segera
                        <br />
                        <span className="tracking-[0.28em]">Akuisisi berikutnya</span>
                      </span>
                    ) : (
                      <Link
                        href={`/collection?category=${cat.id}`}
                        className="link-editorial group font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink"
                      >
                        Filter koleksi
                        <ArrowRight
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    )}
                  </div>
                </Reveal>
              </div>

              {/* Vehicle list / empty state */}
              <div
                className={`lg:col-span-7 ${
                  flipped ? "lg:order-1 lg:col-start-1" : "lg:order-2 lg:col-start-6"
                }`}
              >
                {empty ? (
                  <Reveal delay={0.08}>
                    <div className="flex h-full flex-col justify-between gap-8 border border-ink/25 bg-ivory/70 p-6 sm:p-8">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                          Daftar kendaraan · 00
                        </p>
                        <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold uppercase leading-[0.95] text-ink">
                          Belum ada kendaraan
                          <span className="text-red">.</span>
                        </h3>
                        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/80">
                          Kategori {cat.name} sengaja dibuka sejak awal, tetapi arsip belum memiliki
                          entri yang memenuhi standar pencatatan kami. Tidak ada entri contoh atau
                          data setengah terverifikasi yang dipaksakan masuk — kategori ini akan
                          terisi setelah kendaraan pertama lolos kurasi.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 border-t border-ink/15 pt-5">
                        <Link href="/about" className="btn-square">
                          Baca standar kurasi
                          <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
                        </Link>
                        <Link
                          href="/collection"
                          className="link-editorial font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
                        >
                          Jelajahi {stats.vehicles} kendaraan lain
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                ) : (
                  <Reveal delay={0.08}>
                    <div className="flex items-center justify-between gap-3 border-b border-ink/25 pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      <span>Kendaraan dalam kategori ini</span>
                      <span className="text-ink">{String(summary.count).padStart(2, "0")} entri</span>
                    </div>
                    <ul>
                      {summary.vehicles.map((vehicle, vi) => (
                        <VehicleRow key={vehicle.slug} vehicle={vehicle} index={vi + 1} />
                      ))}
                    </ul>
                  </Reveal>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer CTA */}
      <section className="mt-12 border-t border-ink/20 bg-ivory">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:px-12 xl:px-16">
          <div>
            <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-1.5 w-1.5 bg-red" />
              Lintas kategori
            </p>
            <p className="mt-3 max-w-2xl font-display text-[clamp(1.7rem,3.2vw,2.7rem)] font-semibold uppercase leading-[1.0] text-ink">
              Beberapa kendaraan terbaik sulit dimasukkan ke satu kotak saja.
            </p>
          </div>
          <Link href="/collection" className="btn-square group shrink-0">
            Buka koleksi lengkap
            <ArrowRight
              size={15}
              strokeWidth={1.75}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
