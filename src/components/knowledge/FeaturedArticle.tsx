import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  resolveArticleHero,
  toKnowledgeCard,
  type KnowledgeArticle,
  type KnowledgeCategory,
} from "@/data/under-the-hood";
import { formatArticleDate } from "@/data/under-the-hood/format";
import { ArticleVisual } from "./ArticleVisual";
import { PhotoCredit } from "./PhotoCredit";

/** Editorial lead story on the Under the Hood index. */
export function FeaturedArticle({
  article,
  categories,
}: {
  article: KnowledgeArticle;
  categories?: KnowledgeCategory[];
}) {
  const card = toKnowledgeCard(article, categories);
  const hero = resolveArticleHero(article);

  return (
    <section id="unggulan" className="scroll-mt-[100px] border-b border-ink/15">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <SectionHeading
            index="01"
            kicker="Berkas Pilihan / Featured File"
            title="Sorotan Editorial"
            description="Satu berkas yang kami anggap paling pas menjadi pintu masuk ke ruang pengetahuan ini — dipilih karena kejelasan penjelasannya, bukan karena angka kuncurannya."
            aside={
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {article.id} · {card.categoryName}
              </p>
            }
          />
        </Reveal>

        <Reveal className="mt-12" delay={0.08}>
          <article className="group grid grid-cols-1 border border-ink/25 bg-ivory lg:grid-cols-12">
            <div className="flex flex-col border-b border-ink/20 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div className="relative">
                <ArticleVisual
                  visual={card.hero}
                  title={card.title}
                  fallbackLabel={card.id}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="aspect-[16/10]"
                />
                <span className="absolute left-0 top-0 z-10 flex items-center gap-2 bg-paper px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                  <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
                  {card.id} · Berkas Unggulan
                </span>
                <span className="pointer-events-none absolute bottom-0 right-0 z-10 bg-ink/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory">
                  {card.categoryCode} · {card.difficulty}
                </span>
              </div>

              <figcaption className="flex flex-1 flex-col justify-between gap-3 border-t border-ink/15 px-4 py-4 sm:flex-row sm:items-end sm:px-5">
                <p className="max-w-lg text-[13px] leading-relaxed text-ink/75">
                  {hero?.kind === "photo"
                    ? hero.caption
                    : hero?.kind === "diagram" || hero?.kind === "media"
                      ? hero.caption
                      : "Berkas ini tidak menyertakan foto arsip; visualnya dibangun dari tipografi dan diagram."}
                </p>
                {hero?.kind === "photo" ? (
                  <PhotoCredit credit={hero.photo.credit} className="shrink-0 sm:text-right" />
                ) : hero?.kind === "diagram" ? (
                  <p className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                    {hero.diagram.honesty}
                  </p>
                ) : hero?.kind === "media" ? (
                  <p className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                    {hero.credit || "Media Editorial"}
                  </p>
                ) : null}
              </figcaption>
            </div>

            <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span className="text-red">{card.categoryCode}</span>
                <span>{card.categoryName}</span>
                <span aria-hidden className="h-px w-4 bg-ink/25" />
                <span>{card.contentType}</span>
              </div>

              <h3 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold uppercase leading-[0.95] tracking-[-0.008em] text-ink">
                <Link
                  href={`/under-the-hood/${card.slug}`}
                  className="transition-colors duration-300 hover:text-red focus-visible:text-red"
                >
                  {card.title}
                </Link>
              </h3>

              <p className="mt-5 text-[15px] leading-[1.75] text-ink/80">{card.subtitle}</p>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-ink/70">{card.excerpt}</p>

              <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-ink/20 pt-5 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Diterbitkan
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">
                    {formatArticleDate(card.publishedAt)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Waktu baca
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">
                    ± {card.readingMinutes} menit
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                    Subkategori
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">
                    {card.subcategory}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-auto lg:pt-8">
                <Link
                  href={`/under-the-hood/${card.slug}`}
                  className="btn-square group/btn"
                >
                  Baca berkas
                  <ArrowRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </Link>
                <Link
                  href={`/under-the-hood/category/${card.categorySlug}`}
                  className="link-editorial font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink"
                >
                  Kategori {card.categoryLabel}
                  <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
