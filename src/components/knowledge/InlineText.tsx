import Link from "next/link";
import { getVehicleBySlug } from "@/data/vehicles";
import { GlossaryTerm } from "./GlossaryTerm";
import { Tex } from "./Tex";

/**
 * Safe inline renderer for editorial markup. It never uses
 * `dangerouslySetInnerHTML`: text is tokenised with regular expressions and
 * emitted as React nodes.
 *
 *   **bold**                    → bold
 *   *italic*                    → italic
 *   {{term|definition}}         → accessible glossary disclosure
 *   [[ref:id]]                  → superscript link to a numbered reference
 *   [[art:slug|label]]          → link to another published article
 *   [[veh:slug|label]]          → link to a PROVENANCE vehicle
 *   [[tex:LaTeX]]               → inline mathematical notation rendered by KaTeX
 *   [label](https://…)          → external link
 *
 * Unknown targets degrade to plain text so a missing slug never becomes a
 * broken link.
 */

const INLINE_PATTERN =
  /\*\*([^*]+)\*\*|\*([^*\n]+)\*|\{\{([^|}]+)\|([^}]+)\}\}|\[\[ref:([^\]]+)\]\]|\[\[art:([^|\]]+)(?:\|([^\]]+))?\]\]|\[\[veh:([^|\]]+)(?:\|([^\]]+))?\]\]|\[\[tex:([^\]]+)\]\]|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

export interface InlineTextProps {
  text: string;
  /** Map of reference id → 1-based citation number. Missing ids render nothing. */
  refNumbers?: Record<string, number>;
  /** Slugs reachable in the current archive view (published articles + preview's own draft). */
  articleSlugs?: ReadonlySet<string>;
}

export function InlineText({ text, refNumbers = {}, articleSlugs }: InlineTextProps) {
  if (!text) return null;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const [
      full,
      bold,
      italic,
      term,
      definition,
      refId,
      artSlug,
      artLabel,
      vehSlug,
      vehLabel,
      texSource,
      linkLabel,
      url,
    ] = match;

    if (bold !== undefined) {
      nodes.push(
        <strong key={`b-${key++}`} className="font-semibold text-ink">
          {bold}
        </strong>,
      );
    } else if (italic !== undefined) {
      nodes.push(
        <em key={`i-${key++}`} className="italic">
          {italic}
        </em>,
      );
    } else if (term !== undefined && definition !== undefined) {
      nodes.push(<GlossaryTerm key={`t-${key++}`} term={term.trim()} definition={definition.trim()} />);
    } else if (refId !== undefined) {
      const number = refNumbers[refId.trim()];
      if (typeof number === "number") {
        nodes.push(
          <a
            key={`r-${key++}`}
            href={`#ref-${refId.trim()}`}
            className="knowledge-cite"
            aria-label={`Lihat referensi ${number}`}
            title={`Referensi ${number}`}
          >
            [{number}]
          </a>,
        );
      }
    } else if (artSlug !== undefined) {
      const label = (artLabel ?? artSlug).trim();
      const slug = artSlug.trim();
      if (articleSlugs?.has(slug)) {
        nodes.push(
          <Link
            key={`a-${key++}`}
            href={`/under-the-hood/${slug}`}
            className="knowledge-inline-link"
          >
            {label}
          </Link>,
        );
      } else {
        nodes.push(label);
      }
    } else if (vehSlug !== undefined) {
      const label = (vehLabel ?? vehSlug).trim();
      const target = getVehicleBySlug(vehSlug.trim());
      if (target) {
        nodes.push(
          <Link
            key={`v-${key++}`}
            href={`/vehicles/${target.slug}`}
            className="knowledge-inline-link"
            title={`${target.manufacturer} ${target.model} · ${target.archiveNumber}`}
          >
            {label}
          </Link>,
        );
      } else {
        nodes.push(label);
      }
    } else if (texSource !== undefined) {
      nodes.push(<Tex key={`x-${key++}`} tex={texSource.trim()} className="knowledge-tex-inline" />);
    } else if (linkLabel !== undefined && url !== undefined) {
      nodes.push(
        <a
          key={`e-${key++}`}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="knowledge-inline-link"
        >
          {linkLabel}
        </a>,
      );
    } else {
      nodes.push(full);
    }

    lastIndex = match.index + full.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return <>{nodes}</>;
}
