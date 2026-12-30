import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye } from "lucide-react";
import { ArticleBody } from "@/components/knowledge/ArticleBody";
import { ArticleHeader } from "@/components/knowledge/ArticleHeader";
import { ArticleTopics } from "@/components/knowledge/ArticleTopics";
import { RelatedVehiclesForArticle } from "@/components/knowledge/RelatedVehiclesForArticle";
import { resolveArticleHero } from "@/data/under-the-hood";
import { computeReadingMinutes } from "@/data/under-the-hood/format";
import { getAdminArticleForPreview } from "@/lib/cms/articles";
import { loadKnowledgeArchive } from "@/lib/cms/archive";

export const metadata: Metadata = {
  title: "Pratinjau Artikel",
  robots: { index: false, follow: false },
};
export const instant = false;

interface PreviewPageProps {
  params: Promise<{ id: string }>;
}

const statusText: Record<string, string> = {
  draft: "Draf — belum tampil di arsip publik",
  scheduled: "Terjadwal — belum tampil sampai waktunya tiba",
  published: "Terbit — versi ini tampil di arsip publik",
};

export default async function AdminArticlePreviewPage({ params }: PreviewPageProps) {
  const { id } = await params;
  const article = await getAdminArticleForPreview(id);
  if (!article) notFound();

  const { articles, categories } = await loadKnowledgeArchive();
  const category =
    categories.find((entry) => entry.id === article.category) ?? categories[0];
  const hero = resolveArticleHero(article);
  const readingMinutes = computeReadingMinutes(article);

  const lookupEntries = [...articles];
  if (!lookupEntries.some((entry) => entry.slug === article.slug)) {
    lookupEntries.push(article);
  }
  const articleLookup = Object.fromEntries(
    lookupEntries.map((entry) => [
      entry.slug,
      { id: entry.id, slug: entry.slug, title: entry.title },
    ]),
  );

  return (
    <div className="space-y-4">
      <div className="admin-card flex flex-wrap items-center justify-between gap-3 border-ink/30 bg-ink px-4 py-3 text-ivory">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
          <Eye size={13} strokeWidth={1.75} aria-hidden />
          Mode Pratinjau · {article.id} · {statusText[article.status] ?? article.status}
        </p>
        <Link
          href={`/admin/articles/${article.id}`}
          className="inline-flex items-center gap-1.5 border border-ivory/40 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-ivory hover:text-ink"
        >
          <ArrowLeft size={12} aria-hidden />
          Kembali ke editor
        </Link>
      </div>

      <div className="border border-ink/20 bg-paper">
        <article aria-labelledby="article-title">
          <ArticleHeader
            article={article}
            category={category}
            hero={hero}
            readingMinutes={readingMinutes}
          />

          <div className="border-b border-ink/15 bg-paper">
            <div className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
              <div className="knowledge-article max-w-[58rem]">
                <ArticleBody article={article} articleLookup={articleLookup} />
                <ArticleTopics article={article} />
              </div>
            </div>
          </div>

          <div className="border-b border-ink/15 bg-ivory">
            <div className="mx-auto flex max-w-[1600px] flex-col gap-12 px-5 py-12 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Pratinjau berhenti di sini — daftar berkas terkait dan pager mengikuti arsip publik
                saat artikel benar-benar terbit.
              </p>
              <RelatedVehiclesForArticle article={article} />
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
