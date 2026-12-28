import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { KnowledgeCardData } from "@/data/under-the-hood";
import { formatArticleDateShort } from "@/data/under-the-hood/format";
import { ArticleVisual } from "./ArticleVisual";

interface ArticleCardProps {
  card: KnowledgeCardData;
  priority?: boolean;
  sizes?: string;
  /** Optional override for the top-right meta slot (defaults to difficulty). */
  metaRight?: string;
  /** Short editorial note explaining why this file is linked (e.g. vehicle pages). */
  footerNote?: string;
  className?: string;
}

/**
 * Archive card for a knowledge file. Used on the index, category pages and
 * related-article strips; the single title link stretches over the whole card.
 */
export function ArticleCard({
  card,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px",
  metaRight,
  footerNote,
  className = "",
}: ArticleCardProps) {
  return (
    <article
      className={`group relative flex h-full flex-col border border-ink/20 bg-ivory transition-colors duration-300 hover:border-ink/50 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink/15 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
        <span className="flex items-center gap-2 text-ink">
          <span aria-hidden className="inline-block h-1.5 w-1.5 bg-red" />
          {card.id}
        </span>
        <span className="truncate text-muted">{metaRight ?? `${card.categoryCode} · ${card.difficulty}`}</span>
      </div>

      <div className="relative">
        <ArticleVisual
          visual={card.hero}
          title={card.title}
          fallbackLabel={card.id}
          sizes={sizes}
          priority={priority}
          className="aspect-[16/10]"
        />
        <span className="pointer-events-none absolute bottom-0 left-0 z-10 bg-paper/95 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink">
          {card.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span>{card.contentType}</span>
          <span aria-hidden className="h-px w-3 bg-ink/25" />
          <span>{card.subcategory}</span>
        </div>

        <h3 className="mt-2.5 font-display text-[clamp(1.35rem,2.1vw,1.75rem)] font-semibold uppercase leading-[1.02] tracking-[-0.003em] text-ink">
          <Link
            href={`/under-the-hood/${card.slug}`}
            className="transition-colors duration-300 after:absolute after:inset-0 after:z-20 after:content-[''] group-hover:text-red focus-visible:text-red"
          >
            {card.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-ink/75">{card.excerpt}</p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-ink/15 pt-4">
          <p className="pt-0 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-muted">
            {formatArticleDateShort(card.publishedAt)}
            <br />
            Estimasi {card.readingMinutes} menit baca
          </p>
          <span
            aria-hidden
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink/25 text-ink transition-all duration-300 group-hover:border-red group-hover:bg-red group-hover:text-ivory"
          >
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </span>
        </div>

        {footerNote && (
          <p className="mt-3 text-[12.5px] leading-relaxed text-ink/70">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              Kaitan ·{" "}
            </span>
            {footerNote}
          </p>
        )}
      </div>
    </article>
  );
}
