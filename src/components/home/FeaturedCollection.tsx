import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "@/components/ui/VehicleCard";
import { getCategory } from "@/data/categories";
import { getArchiveStats } from "@/data/stats";
import type { Vehicle } from "@/data/vehicles";
import { formatProduction, featuredCollectionSlugs, getVehicleBySlug } from "@/data/vehicles";

function pick(slug: string): Vehicle {
  const v = getVehicleBySlug(slug);
  if (!v) throw new Error(`Kendaraan unggulan tidak ditemukan: ${slug}`);
  return v;
}

export function FeaturedCollection() {
  const stats = getArchiveStats();
  const [f40, r34, porsche, rx7, sl, m3] = featuredCollectionSlugs.map(pick);
  const m3Category = getCategory(m3.category);

  return (
    <section id="koleksi" className="relative scroll-mt-[80px] border-b border-ink/15">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <Reveal>
          <SectionHeading
            index="01"
            kicker="Koleksi Pilihan / Featured Collection"
            title="Sorotan Koleksi"
            description="Enam kendaraan yang mewakili rentang terluas arsip ini: dari baji V12 Italia hingga GT Jepang yang membuktikan bahwa kecepatan bisa dibangun dengan disiplin."
            aside={
              <Link
                href="/collection"
                className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
              >
                Lihat semua {stats.vehicles} kendaraan
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            }
          />
        </Reveal>

        {/* Row 1 — asymmetric leads */}
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-7">
            <VehicleCard
              vehicle={f40}
              indexLabel="01"
              aspect="aspect-[4/3] sm:aspect-[16/11]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              showSummary
              priority
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:mt-24">
            <VehicleCard
              vehicle={r34}
              indexLabel="02"
              aspect="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[3/4]"
              sizes="(max-width: 1024px) 100vw, 32vw"
            />
            <div className="mt-6 border-t border-ink/20 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Catatan Kurator
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/80">
                Skyline GT-R terakhir era Skyline — penutup babak 30 tahun yang meninggalkan standar
                baru bagi mobil Jepang.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Row 2 — triptych */}
        <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-3 lg:gap-x-8">
          <Reveal>
            <VehicleCard
              vehicle={porsche}
              indexLabel="03"
              aspect="aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </Reveal>
          <Reveal delay={0.08} className="md:mt-16">
            <VehicleCard
              vehicle={rx7}
              indexLabel="04"
              aspect="aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </Reveal>
          <Reveal delay={0.16}>
            <VehicleCard
              vehicle={sl}
              indexLabel="05"
              aspect="aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </Reveal>
        </div>

        {/* Row 3 — horizontal editorial feature */}
        <Reveal>
          <article className="group mt-24 grid grid-cols-1 border-y border-ink/20 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <Link
                href={`/vehicles/${m3.slug}`}
                className="relative block aspect-[16/10] overflow-hidden bg-sand/25"
                aria-label={`${m3.manufacturer} ${m3.model} (${formatProduction(m3)})`}
              >
                <Image
                  src={m3.heroImage}
                  alt={`${m3.manufacturer} ${m3.model} — foto arsip ${m3.archiveNumber}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute left-0 top-0 bg-paper px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                  06 — {m3.archiveNumber}
                </span>
                <span className="absolute bottom-0 right-0 bg-ink/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory">
                  {m3Category.name}
                </span>
              </Link>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-ink/20 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-10 xl:p-12">
              <div>
                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Homologation Hero · {formatProduction(m3)}
                </p>
                <h3 className="mt-5 font-display text-[clamp(2.6rem,4.6vw,4.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.012em] text-ink">
                  BMW M3
                  <br />
                  <span className="text-red">E30</span>
                </h3>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/80">{m3.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {m3.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex gap-3 text-[13.5px] leading-snug text-ink/85">
                      <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-red" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/vehicles/${m3.slug}`}
                className="link-editorial group/link w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
              >
                Buka arsip M3 E30
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden
                  className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
