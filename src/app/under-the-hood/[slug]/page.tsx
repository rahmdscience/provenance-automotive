import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/knowledge/ArticleBody";
import { ArticleHeader } from "@/components/knowledge/ArticleHeader";
import { ArticlePager } from "@/components/knowledge/ArticlePager";
import { ArticleTOC, type ArticleTocItem } from "@/components/knowledge/ArticleTOC";
import { ArticleTopics } from "@/components/knowledge/ArticleTopics";
import { JsonLd } from "@/components/knowledge/JsonLd";
import { BackToTop, ReadingProgress } from "@/components/knowledge/ReadingTools";
import { RelatedArticles } from "@/components/knowledge/RelatedArticles";
import { RelatedVehiclesForArticle } from "@/components/knowledge/RelatedVehiclesForArticle";
import { siteUrl } from "@/data/site";
import { resolveArticleHero, toKnowledgeCard, type KnowledgeArticle } from "@/data/under-the-hood";
import { loadKnowledgeArchive } from "@/lib/cms/archive";
import {
  computeReadingMinutes,
  formatArticleDate,
  isValidIsoDate,
  stripInlineMarkup,
} from "@/data/under-the-hood/format";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Full article content depends on the route slug, so this segment is allowed to
// block during client navigation instead of sharing an App Shell across links.
export const instant = false;

function buildToc(article: KnowledgeArticle): ArticleTocItem[] {
  const items: ArticleTocItem[] = article.sections.map((section, index) => {
    const parts = section.kicker.split("/");
    const label = parts.length > 1 ? parts.slice(1).join("/").trim() : section.kicker.trim();
    return {
      id: section.id,
      index: String(index + 1).padStart(2, "0"),
      label,
      heading: stripInlineMarkup(section.heading),
    };
  });

  if (article.references.length > 0) {
    items.push({
      id: "referensi",
      index: String(items.length + 1).padStart(2, "0"),
      label: "REFERENCES",
      heading: "Daftar Rujukan",
    });
  }

  return items;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { articles, categories } = await loadKnowledgeArchive();
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) return {};

  const card = toKnowledgeCard(article, categories);
  const hero = resolveArticleHero(article);
  const images =
    hero?.kind === "photo"
      ? [
          {
            url: hero.photo.src,
            width: 1920,
            height: Math.round(1920 / hero.photo.aspect),
            alt: card.title,
          },
        ]
      : hero?.kind === "media"
        ? [
            {
              url: hero.src,
              width: hero.width,
              height: hero.height,
              alt: hero.alt || card.title,
            },
          ]
        : undefined;
  const title = card.title;

  return {
    title,
    description: card.excerpt,
    keywords: [...article.tags, card.categoryName, card.subcategory, card.difficulty, card.contentType],
    authors: article.author ? [{ name: article.author }] : undefined,
    alternates: { canonical: `/under-the-hood/${article.slug}` },
    openGraph: {
      type: "article",
      title,
      description: card.excerpt,
      url: `/under-the-hood/${article.slug}`,
      siteName: "PROVENANCE",
      locale: "id_ID",
      publishedTime: card.publishedAt || undefined,
      modifiedTime: card.updatedAt || undefined,
      section: card.categoryName,
      tags: article.tags,
      authors: article.author ? [article.author] : undefined,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description: card.excerpt,
      images: images?.map((image) => image.url),
    },
  };
}

export default async function KnowledgeArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const { articles, categories: archiveCategories } = await loadKnowledgeArchive();
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) notFound();

  const category =
    archiveCategories.find((entry) => entry.id === article.category) ?? archiveCategories[0];
  const card = toKnowledgeCard(article, archiveCategories);
  const articleLookup = Object.fromEntries(
    articles.map((entry) => [entry.slug, { id: entry.id, slug: entry.slug, title: entry.title }]),
  );
  const hero = resolveArticleHero(article);
  const readingMinutes = computeReadingMinutes(article);
  const toc = buildToc(article);

  const publishedAt = isValidIsoDate(card.publishedAt) ? card.publishedAt : undefined;
  const updatedAt = isValidIsoDate(card.updatedAt) ? card.updatedAt : undefined;
  const url = `${siteUrl}/under-the-hood/${article.slug}`;

  const articleLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: card.title,
    description: card.excerpt,
    inLanguage: "id",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: card.categoryName,
    keywords: article.tags.join(", "),
    timeRequired: `PT${readingMinutes}M`,
    isPartOf: {
      "@type": "CollectionPage",
      name: "Under the Hood — PROVENANCE",
      url: `${siteUrl}/under-the-hood`,
    },
    publisher: {
      "@type": "Organization",
      name: "PROVENANCE",
      url: siteUrl,
    },
    ...(publishedAt ? { datePublished: publishedAt } : {}),
    ...(updatedAt ? { dateModified: updatedAt } : {}),
    ...(article.author ? { author: { "@type": "Person", name: article.author } } : {}),
    ...(hero?.kind === "photo"
      ? {
          image: {
            "@type": "ImageObject",
            url: `${siteUrl}${hero.photo.src}`,
            width: 1920,
            height: Math.round(1920 / hero.photo.aspect),
            caption: hero.caption,
          },
        }
      : hero?.kind === "media"
        ? {
            image: {
              "@type": "ImageObject",
              url: `${siteUrl}${hero.src}`,
              width: hero.width,
              height: hero.height,
              caption: hero.caption,
            },
          }
        : {}),
  };

  return (
    <article aria-labelledby="article-title" className="bg-paper">
      <JsonLd data={articleLd} />
      <ReadingProgress />
      <BackToTop />

      <ArticleHeader
        article={article}
        category={category}
        hero={hero}
        readingMinutes={readingMinutes}
      />

      <div className="border-b border-ink/15 bg-paper">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-20 xl:px-16">
          <aside className="knowledge-aside-print-hide lg:col-span-3">
            <div className="lg:sticky lg:top-[104px] lg:max-h-[calc(100dvh-128px)] lg:overflow-y-auto lg:pr-2">
              <ArticleTOC items={toc} />
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="knowledge-article max-w-[58rem]">
              <ArticleBody article={article} articleLookup={articleLookup} />
              <ArticleTopics article={article} />
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-ink/15 bg-ivory print:hidden">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-20 px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
          <RelatedArticles article={article} />
          <RelatedVehiclesForArticle article={article} />
        </div>
      </div>

      <ArticlePager slug={article.slug} />

      {/* Date stamp for print users: hidden on screen where the header carries it. */}
      <p className="sr-only">
        Diterbitkan {formatArticleDate(publishedAt)} · Diperbarui {formatArticleDate(updatedAt)}
      </p>
    </article>
  );
}
