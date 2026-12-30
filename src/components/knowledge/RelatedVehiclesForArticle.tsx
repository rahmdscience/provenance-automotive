import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getRelatedVehiclesForArticle,
  type KnowledgeArticle,
} from "@/data/under-the-hood";


/**
 * Vehicles connected to an article. Each link opens the vehicle's archive
 * sheet, where the same relation appears under RELATED KNOWLEDGE.
 */
export function RelatedVehiclesForArticle({ article }: { article: KnowledgeArticle }) {
  const related = getRelatedVehiclesForArticle(article);
  if (related.length === 0) return null;

  return (
    <section id="kendaraan-terkait" aria-label="Kendaraan terkait" className="scroll-mt-[110px]">
      <Reveal>
        <SectionHeading
          index="10"
          kicker="Kendaraan Terkait / Related Vehicles"
          title="Kendaraan di Arsip PROVENANCE"
          description="Contoh nyata dan kaitan historis yang tersimpan sebagai lembar arsip kendaraan. Klik untuk membuka spesifikasi, sejarah, dan galeri lengkapnya."
          aside={
            <Link
              href="/collection"
              className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
            >
              Telusuri seluruh koleksi kendaraan
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          }
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {related.map(({ vehicle, reason }, index) => (
          <Reveal key={vehicle.slug} delay={index * 0.05}>
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="group flex h-full flex-col gap-4 border border-ink/20 bg-paper p-4 transition-colors duration-300 hover:border-ink/50 sm:flex-row"
            >
              <span className="relative block h-36 w-full shrink-0 overflow-hidden bg-sand/25 sm:h-28 sm:w-40">
                <Image
                  src={vehicle.heroImage}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 160px"
                  className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                <span className="absolute left-0 top-0 bg-paper/95 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink">
                  {vehicle.archiveNumber}
                </span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                  {vehicle.manufacturer} · {vehicle.modelCode}
                </span>
                <span className="mt-0.5 font-display text-[1.4rem] font-semibold uppercase leading-none text-ink transition-colors duration-300 group-hover:text-red">
                  {vehicle.model}
                </span>
                <span className="mt-2 text-[13px] leading-relaxed text-ink/75">{reason}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink">
                  Buka lembar arsip
                  <ArrowUpRight
                    size={12}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
