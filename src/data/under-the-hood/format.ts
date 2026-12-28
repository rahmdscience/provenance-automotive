import type { ArticleBlock, ArticleSection } from "./types";

/** Average silent reading speed used for the archive's reading-time estimate. */
export const READING_WORDS_PER_MINUTE = 200;

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

/**
 * Converts inline editorial markup into plain text for search, word counts
 * and accessibility labels. It never executes or interprets HTML.
 *
 * Supported markup:
 *   **bold**                      → bold
 *   {{term|definition}}           → inline glossary term
 *   [[ref:reference-id]]          → citation marker
 *   [[art:slug|label]]            → internal article link
 *   [[veh:slug|label]]            → internal vehicle link
 *   [label](https://…)            → external link
 */
export function stripInlineMarkup(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/\{\{([^|}]+)\|[^}]+\}\}/g, "$1")
    .replace(/\[\[ref:([^\]]+)\]\]/g, "")
    .replace(/\[\[(?:art|veh):([^|\]]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function collectBlockText(block: ArticleBlock): string[] {
  const out: string[] = [];
  const push = (value: string | undefined) => {
    if (value) out.push(stripInlineMarkup(value));
  };
  switch (block.type) {
    case "paragraph":
      push(block.text);
      break;
    case "heading":
      push(block.text);
      break;
    case "list":
      block.items.forEach(push);
      break;
    case "image":
      push(block.alt);
      push(block.caption);
      break;
    case "diagram":
      push(block.caption);
      break;
    case "keyTakeaways":
      block.items.forEach(push);
      break;
    case "formula":
      push(block.name);
      push(block.expression);
      block.variables.forEach((v) => {
        push(v.symbol);
        push(v.meaning);
      });
      push(block.note);
      break;
    case "table":
      push(block.caption);
      block.columns.forEach(push);
      block.rows.forEach((row) => row.forEach(push));
      push(block.note);
      break;
    case "steps":
      push(block.title);
      block.items.forEach((item) => {
        push(item.title);
        push(item.text);
      });
      break;
    case "analogy":
      push(block.title);
      push(block.analogy);
      push(block.mapping);
      push(block.limit);
      break;
    case "application":
      push(block.title);
      push(block.text);
      block.points?.forEach(push);
      break;
    case "note":
      push(block.title);
      push(block.text);
      break;
    case "glossary":
      block.items.forEach((item) => {
        push(item.term);
        push(item.definition);
      });
      break;
    case "relatedArticle":
    case "relatedVehicle":
      push(block.reason);
      break;
  }
  return out;
}

export function countWordsInBlocks(blocks: ArticleBlock[]): number {
  return blocks
    .flatMap(collectBlockText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

export function countArticleWords(article: {
  title: string;
  subtitle: string;
  excerpt: string;
  intro: string[];
  sections: ArticleSection[];
}): number {
  const headerWords = [article.title, article.subtitle, article.excerpt, ...article.intro]
    .map(stripInlineMarkup)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return headerWords + countWordsInBlocks(article.sections.flatMap((section) => section.content));
}

/** Reading time derived from actual article text, never hand-entered. */
export function computeReadingMinutes(article: {
  title: string;
  subtitle: string;
  excerpt: string;
  intro: string[];
  sections: ArticleSection[];
}): number {
  const words = countArticleWords(article);
  return Math.max(1, Math.ceil(words / READING_WORDS_PER_MINUTE));
}

/**
 * Formats an ISO date (`YYYY-MM-DD`) without depending on the host timezone,
 * so server and client render identical Indonesian dates.
 */
export function formatArticleDate(iso?: string): string {
  if (!iso) return "Not available";
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return "Not available";
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return "Not available";
  return `${day} ${MONTHS_ID[month - 1]} ${year}`;
}

const MONTHS_ID_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

/** Compact deterministic date used on cards and archive strips (`17 Des 2026`). */
export function formatArticleDateShort(iso?: string): string {
  if (!iso) return "Not available";
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return "Not available";
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return "Not available";
  return `${day} ${MONTHS_ID_SHORT[month - 1]} ${year}`;
}

export function isValidIsoDate(iso?: string): boolean {
  if (!iso) return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return false;
  const date = new Date(`${iso}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) &&
    date.getUTCFullYear() === Number(match[1]) &&
    date.getUTCMonth() + 1 === Number(match[2]) &&
    date.getUTCDate() === Number(match[3])
  );
}
