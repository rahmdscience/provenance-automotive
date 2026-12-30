import { getReferenceNumbers, type KnowledgeArticle } from "@/data/under-the-hood";
import { BlockRenderer, type ArticleLookupEntry } from "./ArticleBlocks";
import { InlineText } from "./InlineText";
import { ReferencesList } from "./ReferencesList";
import { SectionAnchorCopy } from "./SectionAnchorCopy";

interface ArticleBodyProps {
  article: KnowledgeArticle;
  /**
   * Reachable articles for `[[art:slug|label]]` links and `relatedArticle`
   * blocks. Derived from the request-time archive (or preview candidates).
   */
  articleLookup?: Readonly<Record<string, ArticleLookupEntry>>;
}

/**
 * Server-rendered article body: intro, numbered editorial sections, all
 * content blocks and the numbered reference list.
 */
export function ArticleBody({ article, articleLookup }: ArticleBodyProps) {
  const refNumbers = getReferenceNumbers(article);
  const articleSlugs = articleLookup ? new Set(Object.keys(articleLookup)) : undefined;

  return (
    <>
      <div className="space-y-5">
        {article.intro.map((paragraph, index) => (
          <p
            key={index}
            className={index === 0 ? "knowledge-lead knowledge-p" : "knowledge-p"}
          >
            <InlineText text={paragraph} refNumbers={refNumbers} articleSlugs={articleSlugs} />
          </p>
        ))}
      </div>

      {article.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="knowledge-section scroll-mt-[110px]"
        >
          <div className="flex items-start justify-between gap-4 border-t border-ink/25 pt-4">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="inline-block h-2 w-2 bg-red" />
              {section.kicker}
            </p>
            <SectionAnchorCopy id={section.id} label={section.heading} />
          </div>

          <h2
            id={`${section.id}-heading`}
            className="mt-4 max-w-[46rem] font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold uppercase leading-[0.94] tracking-[-0.008em] text-ink"
          >
            <InlineText text={section.heading} refNumbers={refNumbers} articleSlugs={articleSlugs} />
          </h2>

          <div className="mt-7 space-y-6 sm:space-y-7">
            {section.content.map((block, index) => (
              <BlockRenderer
                key={`${section.id}-${index}`}
                block={block}
                refNumbers={refNumbers}
                articleSlugs={articleSlugs}
                articleLookup={articleLookup}
              />
            ))}
          </div>
        </section>
      ))}

      {article.references.length > 0 && (
        <ReferencesList
          references={article.references}
          indexLabel={String(article.sections.length + 1).padStart(2, "0")}
        />
      )}
    </>
  );
}
