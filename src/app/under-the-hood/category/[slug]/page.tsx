import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ArticleCard } from "@/components/knowledge/ArticleCard";
import { JsonLd } from "@/components/knowledge/JsonLd";
import { KnowledgeBreadcrumbs } from "@/components/knowledge/KnowledgeBreadcrumbs";
import { knowledgeCategories, toKnowledgeCard, type KnowledgeCategory } from "@/data/under-the-hood";
import {
  getArticlesByKnowledgeCategory,
  getKnowledgeCategoryBySlug,
  getKnowledgeCategorySummaries,
  loadKnowledgeArchive,
} from "@/lib/cms/archive";
import { siteUrl } from "@/data/site";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

// Category content depends on the route slug, so allow the segment to block.
export const instant = false;

export function generateStaticParams() {
  return knowledgeCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getKnowledgeCategoryBySlug(slug);
  if (!category) return {};
  const title = `Under the Hood: ${category.label}`;
  const description = `${category.description} Kategori ${category.code} di ruang pengetahuan UNDER THE HOOD PROVENANCE.`;
  return {
    title,
    description,
    alternates: { canonical: `/under-the-hood/category/${category.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `/under-the-hood/category/${category.slug}`,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

function CategoryGlyph({ category }: { category: KnowledgeCategory }) {
  return (
    <span
      aria-hidden
      className="flex h-20 w-20 items-center justify-center border border-ink/25 bg-ivory text-ink sm:h-28 sm:w-28"
    >
      <svg
        viewBox="0 0 24 24"
        width="52"
        height="52"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path d={category.glyph} />
      </svg>
    </span>
  );
}

export default async function KnowledgeCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getKnowledgeCategoryBySlug(slug);
  if (!category) notFound();

  const { categories } = await loadKnowledgeArchive();
  const articles = await getArticlesByKnowledgeCategory(category.id);
  const others = (await getKnowledgeCategorySummaries()).filter(
    (summary) => summary.category.id !== category.id,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Under the Hood: ${category.label}`,
    description: category.description,
    url: `${siteUrl}/under-the-hood/category/${category.slug}`,
    inLanguage: "id",
    isPartOf: { "@type": "WebSite", name: "PROVENANCE", url: siteUrl },
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <header className="relative overflow-hidden border-b border-ink/15">
        <div
          aria-hidden
          className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] border-l border-ink/10 lg:block"
        />
        <div className="relative mx-auto max-w-[1600px] px-5 pb-14 pt-5 sm:px-8 lg:px-12 lg:pb-20 xl:px-16">
          <div className="border-b border-ink/20 pb-4">
            <KnowledgeBreadcrumbs
              items={[
                { label: "Beranda", href: "/" },
                { label: "Under the Hood", href: "/under-the-hood" },
                { label: "Kategori", href: "/under-the-hood/category" },
                { label: category.label },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-10 pt-10 lg:grid-cols-12 lg:items-end lg:pt-14">
            <div className="lg:col-span-8">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
                <span aria-hidden className="inline-block h-2 w-2 bg-red" />
                <span className="text-ink">
                  Kategori {category.index} / {category.code}
                </span>
                <span aria-hidden className="h-px w-4 bg-ink/25" />
                <span>{category.name}</span>
              </p>

              <h1 className="mt-6 font-display text-[clamp(2.8rem,7.6vw,6.8rem)] font-bold uppercase leading-[0.86] tracking-[-0.018em] text-ink [overflow-wrap:anywhere]">
                {category.label}
                <span className="text-red">.</span>
              </h1>

              <p className="mt-5 font-jp text-[11px] tracking-[0.32em] text-muted">{category.jp}</p>

              <p className="mt-6 max-w-2xl text-[16px] leading-[1.8] text-ink/80">
                {category.description}
              </p>
              <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
                {category.blurb}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="flex items-start justify-between gap-6 border border-ink/25 bg-ivory p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                    Berkas dalam kategori
                  </p>
                  <p className="mt-2 font-display text-[64px] font-semibold leading-none text-ink">
                    {String(articles.length).padStart(2, "0")}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {category.topics.join(" · ")}
                  </p>
                </div>
                <CategoryGlyph category={category} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-ink/15 bg-paper">
        <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/20 pb-6">
            <div>
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
                Daftar Berkas / Category Files
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.008em] text-ink">
                Berkas di Kategori Ini
              </h2>
            </div>
            {articles.length > 0 && (
              <Link
                href={`/under-the-hood?category=${category.slug}`}
                className="link-editorial group font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink"
              >
                <Search size={13} strokeWidth={1.75} aria-hidden />
                Saring di arsip lengkap
                <ArrowUpRight
                  size={13}
                  strokeWidth={1.75}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            )}
          </div>

          {articles.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {articles.map((article, index) => (
                <Reveal key={article.slug} delay={index * 0.05}>
                  <ArticleCard
                    card={toKnowledgeCard(article, categories)}
                    priority={index < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-ink/25 bg-ivory px-6 py-14 sm:px-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Kategori kosong — 00 berkas
              </p>
              <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-bold uppercase leading-[0.95] text-ink">
                Belum Ada Berkas di Kategori Ini
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/75">
                Kategori ini sudah terdaftar di indeks arsip, tetapi belum ada berkas yang
                diterbitkan di dalamnya. Sementara itu, telusuri berkas yang tersedia di kategori
                lain.
              </p>
              <Link href="/under-the-hood#kategori" className="btn-square group mt-7">
                <ArrowLeft
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                Lihat semua kategori
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/20 pb-5">
            <h2 className="font-display text-[clamp(1.7rem,3.2vw,2.6rem)] font-bold uppercase leading-[0.95] text-ink">
              Kategori Lain
            </h2>
            <Link href="/under-the-hood" className="link-editorial font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink">
              <ArrowLeft size={13} strokeWidth={1.75} aria-hidden />
              Kembali ke indeks Under the Hood
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map(({ category: other, count }) => (
              <li key={other.id} className="border-b border-ink/15">
                <Link
                  href={`/under-the-hood/category/${other.slug}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                      {other.index} / {other.code} · {String(count).padStart(2, "0")} berkas
                    </span>
                    <span className="mt-0.5 block truncate font-display text-[1.35rem] font-semibold uppercase leading-none text-ink transition-colors group-hover:text-red">
                      {other.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden
                    className="shrink-0 text-ink transition-colors group-hover:text-red"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
