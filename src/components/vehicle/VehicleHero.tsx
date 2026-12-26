import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronRight, Images } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { getCategory } from "@/data/categories";
import { photos } from "@/data/photos";
import { formatProduction, type Vehicle } from "@/data/vehicles";

interface VehicleHeroProps {
  vehicle: Vehicle;
}

export function VehicleHero({ vehicle }: VehicleHeroProps) {
  const primary = getCategory(vehicle.category);
  const heroPhoto = photos[vehicle.slug]?.hero;

  return (
    <section className="relative overflow-hidden border-b border-ink/15">
      <div
        aria-hidden
        className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] border-l border-ink/10 lg:block"
      />
      <div className="relative mx-auto max-w-[1600px] px-5 pb-14 pt-5 sm:px-8 lg:px-12 lg:pb-20 xl:px-16">
        {/* Breadcrumb strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Beranda
            </Link>
            <ChevronRight size={12} strokeWidth={1.75} aria-hidden />
            <Link href="/collection" className="transition-colors hover:text-ink">
              Koleksi
            </Link>
            <ChevronRight size={12} strokeWidth={1.75} aria-hidden />
            <span aria-current="page" className="text-ink">
              {vehicle.manufacturer} {vehicle.model}
            </span>
          </nav>
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <span aria-hidden className="h-1.5 w-1.5 bg-red" />
            Lembar Arsip · <span className="text-ink">{vehicle.archiveNumber}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-14">
          {/* Editorial identity */}
          <div className="flex flex-col lg:col-span-7">
            <Reveal>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
                <span aria-hidden className="inline-block h-2 w-2 bg-red" />
                <span className="text-ink">{vehicle.manufacturer}</span>
                <span aria-hidden className="h-px w-5 bg-ink/30" />
                <span>{vehicle.epithet}</span>
              </p>
            </Reveal>

            <Reveal delay={0.07}>
              <h1
                id="vehicle-title"
                className="mt-6 font-display text-[clamp(2.9rem,7.2vw,6.6rem)] font-bold uppercase leading-[0.86] tracking-[-0.018em] text-ink [overflow-wrap:anywhere]"
              >
                {vehicle.model}
                <span className="text-red">.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span>{vehicle.modelCode}</span>
                <span aria-hidden className="h-px w-4 bg-ink/25" />
                <span>{formatProduction(vehicle)}</span>
                <span aria-hidden className="h-px w-4 bg-ink/25" />
                <span>
                  {vehicle.country} · {vehicle.countryCode}
                </span>
              </p>
              <p className="mt-5 max-w-[36rem] text-[16px] leading-[1.75] text-ink/85 sm:text-[17px]">
                {vehicle.description}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/20 pt-5 sm:grid-cols-4">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Tahun Produksi
                  </dt>
                  <dd className="mt-1.5 text-[14px] font-medium leading-snug text-ink">
                    {formatProduction(vehicle)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Pabrikan
                  </dt>
                  <dd className="mt-1.5 text-[14px] font-medium leading-snug text-ink">
                    {vehicle.manufacturer}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Kode Model
                  </dt>
                  <dd className="mt-1.5 text-[14px] font-medium leading-snug text-ink">
                    {vehicle.modelCode}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    No. Arsip
                  </dt>
                  <dd className="mt-1.5 font-mono text-[13px] font-medium leading-snug tracking-[0.1em] text-red">
                    {vehicle.archiveNumber}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a href="#ikhtisar" className="btn-square group">
                  Baca arsipnya
                  <ArrowDown
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </a>
                <a
                  href="#galeri"
                  className="link-editorial font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
                >
                  <Images size={14} strokeWidth={1.75} aria-hidden />
                  Galeri foto ({vehicle.gallery.length + 1})
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-10 flex flex-wrap items-center gap-2">
                <span className="mr-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                  Tercatat di
                </span>
                {vehicle.categories.map((id) => {
                  const cat = getCategory(id);
                  return (
                    <Link
                      key={id}
                      href={`/collection?category=${cat.id}`}
                      className="border border-ink/25 bg-ivory/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
                    >
                      {cat.name}
                    </Link>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Hero plate */}
          <div className="relative lg:col-span-5">
            <span
              aria-hidden
              className="text-vertical absolute -right-7 top-4 hidden font-jp text-[10.5px] tracking-[0.45em] text-muted/80 xl:block"
            >
              車両資料 ・ 技術資料 ・ 保存版
            </span>

            <Reveal delay={0.1} y={24}>
              <figure className="relative">
                <div className="border border-ink/25 bg-ivory p-2 sm:p-3">
                  <div className="relative">
                    <div className="relative aspect-[4/3] overflow-hidden bg-sand/25 sm:aspect-[5/4] lg:aspect-[4/5]">
                      <Image
                        src={vehicle.heroImage}
                        alt={`${vehicle.manufacturer} ${vehicle.model} — foto arsip ${vehicle.archiveNumber}`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                        style={{ objectPosition: "50% 55%" }}
                      />
                    </div>
                    <div
                      aria-hidden
                      className="crop-marks pointer-events-none absolute inset-0 z-10 text-ivory"
                    />
                    <span className="pointer-events-none absolute left-4 top-4 z-10 bg-paper/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                      {vehicle.archiveNumber} · {primary.name}
                    </span>
                    <p className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent px-4 pb-3 pt-10 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-ivory">
                      {vehicle.country} · {vehicle.bodyStyle}
                    </p>
                  </div>
                </div>

                <figcaption className="relative z-20 mx-3 -mt-px border border-ink/20 bg-paper px-4 py-4 sm:mx-5 sm:-mt-10 sm:px-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                        Foto Utama · {heroPhoto ? "Wikimedia Commons" : "Arsip"}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-snug text-ink">
                        {heroPhoto?.caption ?? `${vehicle.manufacturer} ${vehicle.model}`}
                      </p>
                    </div>
                    <span className="stamp shrink-0 -rotate-3 text-[8.5px] text-red" aria-hidden>
                      Arsip
                      <br />
                      {vehicle.archiveNumber}
                    </span>
                  </div>
                  {heroPhoto && (
                    <p className="mt-3 border-t border-ink/15 pt-3 font-mono text-[9.5px] leading-relaxed tracking-[0.06em] text-muted">
                      Foto: {heroPhoto.author} · {heroPhoto.license} ·{" "}
                      <a
                        href={heroPhoto.sourceUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="underline decoration-muted/50 underline-offset-2 transition-colors hover:text-red"
                      >
                        sumber berkas
                      </a>
                    </p>
                  )}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.25}>
              <Link
                href="/collection"
                className="mt-8 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink lg:inline-flex"
              >
                <ArrowRight size={13} strokeWidth={1.75} aria-hidden className="rotate-180" />
                Kembali ke katalog
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
