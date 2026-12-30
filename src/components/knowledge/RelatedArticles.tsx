import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getRelatedKnowledgeArticles, loadKnowledgeArchive } from "@/lib/cms/archive";
import { toKnowledgeCard, type KnowledgeArticle } from "@/data/under-the-hood";
import { ArticleCard } from "./ArticleCard";

/** Related knowledge files shown at the end of an article. */
export async function RelatedArticles({ article }: { article: KnowledgeArticle }) {
  const related = await getRelatedKnowledgeArticles(article, 3);
  const { categories } = await loadKnowledgeArchive();
  if (related.length === 0) return null;

  return (
    <section id="berkas-terkait" aria-label="Berkas terkait" className="scroll-mt-[110px]">
      <Reveal>
        <SectionHeading
          index="09"
          kicker="Bacaan Terkait / Related Files"
          title="Berkas Lain dari Arsip Pengetahuan"
          description="Tiga berkas lain yang terhubung dengan topik ini — dipilih dari relasi eksplisit redaksi, lalu dilengkapi berkas sekategori bila relasi belum cukup."
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item, index) => (
          <Reveal key={item.slug} delay={index * 0.06}>
            <ArticleCard
              card={toKnowledgeCard(item, categories)}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
