import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getArticlesForVehicle, loadKnowledgeArchive } from "@/lib/cms/archive";
import { toKnowledgeCard } from "@/data/under-the-hood";
import type { Vehicle } from "@/data/vehicles";
import { ArticleCard } from "./ArticleCard";

/**
 * RELATED KNOWLEDGE section for a vehicle sheet. The relations are derived
 * from the same map the article pages use, so every back-link is guaranteed
 * to correspond to a link on the article side. Hidden when empty.
 */
export async function VehicleKnowledge({ vehicle }: { vehicle: Vehicle }) {
  const entries = await getArticlesForVehicle(vehicle.slug);
  const { categories } = await loadKnowledgeArchive();
  if (entries.length === 0) return null;

  return (
    <section id="pengetahuan" className="scroll-mt-[116px] border-b border-ink/15 bg-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <SectionHeading
            index="08"
            kicker="Pengetahuan Terkait / Related Knowledge"
            title="Berkas Under the Hood"
            description={`Penjelasan teknis yang membedah prinsip di balik ${vehicle.manufacturer} ${vehicle.model} — ditulis di ruang pengetahuan PROVENANCE dan tertaut dua arah dengan lembar arsip ini.`}
            aside={
              <Link
                href="/under-the-hood"
                className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
              >
                Buka ruang pengetahuan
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

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {entries.map(({ article, reason }, index) => (
            <Reveal key={article.slug} delay={index * 0.06}>
              <ArticleCard
                card={toKnowledgeCard(article, categories)}
                footerNote={reason}
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
