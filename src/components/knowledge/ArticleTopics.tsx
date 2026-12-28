import Link from "next/link";
import type { KnowledgeArticle } from "@/data/under-the-hood";

/** Topic tags at the end of an article; each opens the archive pre-filtered. */
export function ArticleTopics({ article }: { article: KnowledgeArticle }) {
  if (article.tags.length === 0) return null;

  return (
    <div className="knowledge-wide mt-10 border-t border-ink/20 pt-5 print:hidden">
      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
        Topik dalam berkas ini
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <li key={tag}>
            <Link
              href={`/under-the-hood?tag=${encodeURIComponent(tag)}`}
              className="inline-flex border border-ink/25 bg-ivory px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
            >
              {tag}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
