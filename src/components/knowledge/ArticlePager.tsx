import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getKnowledgeArticleNeighbours,
  getKnowledgeCategorySummaries,
} from "@/lib/cms/archive";
import { computeReadingMinutes } from "@/data/under-the-hood/format";

/** Bottom pager: back to index plus previous/next article in archive order. */
export async function ArticlePager({ slug }: { slug: string }) {
  const neighbours = await getKnowledgeArticleNeighbours(slug);
  if (!neighbours) return null;
  const { prev, next } = neighbours;
  const categories = await getKnowledgeCategorySummaries();

  const metaFor = (article: typeof prev) => {
    const category = categories.find((entry) => entry.category.id === article.category)?.category;
    return `${category?.code ?? "UTH"} · ± ${computeReadingMinutes(article)} menit baca`;
  };

  return (
    <nav aria-label="Navigasi berkas sebelumnya dan berikutnya" className="bg-paper print:hidden">
      <div className="mx-auto max-w-[1600px] border-b border-ink/15">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
          <Link
            href="/under-the-hood"
            className="link-editorial font-mono text-[10px] uppercase tracking-[0.18em] text-ink"
          >
            <ArrowLeft size={13} strokeWidth={1.75} aria-hidden />
            Kembali ke indeks Under the Hood
          </Link>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
            Arsip Pengetahuan · Edisi 01
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          <Link
            href={`/under-the-hood/${prev.slug}`}
            className="group flex flex-col gap-3 border-b border-ink/15 px-5 py-8 transition-colors hover:bg-ivory sm:border-b-0 sm:border-r sm:px-8 lg:px-12 lg:py-10 xl:pl-16"
          >
            <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <ArrowLeft
                size={14}
                strokeWidth={1.75}
                aria-hidden
                className="text-red transition-transform duration-300 group-hover:-translate-x-1"
              />
              Berkas Sebelumnya · {prev.id}
            </span>
            <span className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] font-semibold uppercase leading-[0.98] tracking-[-0.004em] text-ink transition-colors duration-300 group-hover:text-red">
              {prev.title}
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
              {metaFor(prev)}
            </span>
          </Link>

          <Link
            href={`/under-the-hood/${next.slug}`}
            className="group flex flex-col gap-3 px-5 py-8 transition-colors hover:bg-ivory sm:items-end sm:text-right sm:px-8 lg:px-12 lg:py-10 xl:pr-16"
          >
            <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Berkas Berikutnya · {next.id}
              <ArrowRight
                size={14}
                strokeWidth={1.75}
                aria-hidden
                className="text-red transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
            <span className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] font-semibold uppercase leading-[0.98] tracking-[-0.004em] text-ink transition-colors duration-300 group-hover:text-red">
              {next.title}
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
              {metaFor(next)}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
