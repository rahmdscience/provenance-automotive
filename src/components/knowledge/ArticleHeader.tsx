import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type {
  KnowledgeArticle,
  KnowledgeCategory,
  ResolvedHero,
} from "@/data/under-the-hood";
import { formatArticleDate } from "@/data/under-the-hood/format";
import { ArticleActions } from "./ArticleActions";
import { DiagramPlate } from "./DiagramPlate";
import { KnowledgeBreadcrumbs } from "./KnowledgeBreadcrumbs";
import { PhotoCredit } from "./PhotoCredit";

interface ArticleHeaderProps {
  article: KnowledgeArticle;
  category: KnowledgeCategory;
  hero: ResolvedHero | null;
  readingMinutes: number;
}

/**
 * Editorial header for a knowledge file: breadcrumb, identity, metadata,
 * actions and the archivist's plate for the hero photograph or diagram.
 * Without a hero, a typographic plate carries the identity instead.
 */
export function ArticleHeader({ article, category, hero, readingMinutes }: ArticleHeaderProps) {
  const author = article.author?.trim() || "Not available";

  return (
    <header className="relative overflow-hidden border-b border-ink/15">
      <div
        aria-hidden
        className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[40%] border-l border-ink/10 lg:block"
      />
      <span
        aria-hidden
        className="text-vertical pointer-events-none absolute right-8 top-32 z-10 hidden font-jp text-[10.5px] tracking-[0.45em] text-muted/80 xl:block"
      >
        {category.jp} ・ 知識編 ・ 保存版
      </span>

      <div className="relative mx-auto max-w-[1600px] px-5 pb-14 pt-5 sm:px-8 lg:px-12 lg:pb-20 xl:px-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-4">
          <KnowledgeBreadcrumbs
            items={[
              { label: "Beranda", href: "/" },
              { label: "Under the Hood", href: "/under-the-hood" },
              {
                label: category.label,
                href: `/under-the-hood/category/${category.slug}`,
              },
              { label: article.id },
            ]}
          />
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
            Berkas Pengetahuan · <span className="text-ink">{article.id}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-14">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                <span aria-hidden className="inline-block h-2 w-2 bg-red" />
                <span className="text-red">{category.code}</span>
                <span>{category.name}</span>
                <span aria-hidden className="h-px w-4 bg-ink/25" />
                <span>{article.contentType}</span>
                <span aria-hidden className="h-px w-4 bg-ink/25" />
                <span>{article.difficulty}</span>
              </p>

              <h1
                id="article-title"
                className="mt-6 font-display text-[clamp(2.5rem,5.9vw,5.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.016em] text-ink [overflow-wrap:anywhere]"
              >
                {article.title}
              </h1>

              <p className="mt-6 max-w-2xl text-[16.5px] leading-[1.72] text-ink/80 sm:text-[18px]">
                {article.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/20 pt-5 sm:grid-cols-4">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Penulis
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink">
                    {author}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Diterbitkan
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink">
                    {formatArticleDate(article.publishedAt)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Diperbarui
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink">
                    {formatArticleDate(article.updatedAt)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Waktu baca
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink">
                    ± {readingMinutes} menit
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-2">
                <Link
                  href={`/under-the-hood/category/${category.slug}`}
                  className="inline-flex items-center gap-2 border border-ink/25 bg-ivory px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
                >
                  {category.label}
                  <span className="font-jp text-[9px] tracking-[0.2em] opacity-70" aria-hidden>
                    {category.jp}
                  </span>
                </Link>
                <span className="border border-ink/25 bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Tingkat: {article.difficulty}
                </span>
                <span className="border border-ink/25 bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {cardTypeLabel(article.contentType)}
                </span>
              </div>

              <ArticleActions title={article.title} />
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <Reveal delay={0.1} y={22}>
              {hero?.kind === "photo" ? (
                <figure className="relative">
                  <div className="border border-ink/25 bg-ivory p-2 sm:p-3">
                    <div className="relative">
                      <div className="relative aspect-[4/3] overflow-hidden bg-sand/25">
                        <Image
                          src={hero.photo.src}
                          alt={hero.alt}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                          style={{ objectPosition: "50% 55%" }}
                        />
                      </div>
                      <span
                        aria-hidden
                        className="crop-marks pointer-events-none absolute inset-0 z-10 text-ivory"
                      />
                      <span className="pointer-events-none absolute left-3 top-3 z-10 bg-paper/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                        {article.id} · {category.code}
                      </span>
                      <Link
                        href={`/vehicles/${hero.vehicleSlug}`}
                        className="absolute bottom-0 right-0 z-10 inline-flex items-center gap-1.5 bg-ink/85 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition-colors hover:bg-red"
                      >
                        {hero.archiveNumber ? `Arsip ${hero.archiveNumber}` : "Buka arsip kendaraan"}
                        <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden />
                      </Link>
                    </div>
                  </div>

                  <figcaption className="relative z-20 mx-3 -mt-px border border-ink/20 bg-paper px-4 py-4 sm:mx-5 sm:-mt-10 sm:px-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                      Visual Utama · Foto Arsip
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-snug text-ink">{hero.caption}</p>
                    <div className="mt-3 border-t border-ink/15 pt-3">
                      <PhotoCredit credit={hero.photo.credit} />
                    </div>
                  </figcaption>
                </figure>
              ) : hero?.kind === "media" ? (
                <figure className="relative">
                  <div className="border border-ink/25 bg-ivory p-2 sm:p-3">
                    <div className="relative">
                      <div
                        className="relative overflow-hidden bg-sand/25"
                        style={{ aspectRatio: `${hero.width} / ${hero.height}` }}
                      >
                        <Image
                          src={hero.src}
                          alt={hero.alt}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                      <span
                        aria-hidden
                        className="crop-marks pointer-events-none absolute inset-0 z-10 text-ivory"
                      />
                      <span className="pointer-events-none absolute left-3 top-3 z-10 bg-paper/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                        {article.id} · {category.code}
                      </span>
                    </div>
                  </div>

                  <figcaption className="relative z-20 mx-3 -mt-px border border-ink/20 bg-paper px-4 py-4 sm:mx-5 sm:-mt-10 sm:px-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                      Visual Utama · Media Editorial
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-snug text-ink">
                      {hero.caption || hero.alt}
                    </p>
                    {hero.credit && (
                      <p className="mt-3 border-t border-ink/15 pt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        {hero.credit}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ) : hero?.kind === "diagram" ? (
                <DiagramPlate diagramId={hero.diagram.id} caption={hero.caption} />
              ) : (
                <div className="border border-ink/25 bg-ivory p-2 sm:p-3">
                  <div className="bp-paper-grid border border-ink/15 p-6 sm:p-8">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      Berkas tanpa visual utama
                    </p>
                    <p className="mt-4 font-display text-[clamp(2.4rem,4.4vw,3.4rem)] font-semibold uppercase leading-[0.92] text-ink">
                      {article.id}
                      <span className="text-red">.</span>
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-red">
                      {category.name}
                    </p>
                    <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-ink/20 pt-4">
                      <div>
                        <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                          Kategori
                        </dt>
                        <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">
                          {category.code} · {category.label}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                          Jenis
                        </dt>
                        <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">
                          {article.contentType}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                          Tingkat
                        </dt>
                        <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">
                          {article.difficulty}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                          Bagian
                        </dt>
                        <dd className="mt-1 text-[13px] font-medium leading-snug text-ink">
                          {article.sections.length} bagian inti
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-6 border-t border-ink/15 pt-4 text-[13px] leading-relaxed text-ink/70">
                      Berkas ini tidak memiliki foto arsip atau diagram utama. Isi dan strukturnya
                      tetap disajikan utuh dalam tata letak tipografis.
                    </p>
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </header>
  );
}

function cardTypeLabel(contentType: KnowledgeArticle["contentType"]): string {
  switch (contentType) {
    case "Engineering File":
      return "Berkas rekayasa";
    case "Field Guide":
      return "Panduan lapangan";
    case "History File":
      return "Berkas sejarah";
    case "Culture Note":
      return "Catatan budaya";
  }
}
