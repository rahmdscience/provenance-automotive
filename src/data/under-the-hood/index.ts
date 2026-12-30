import { photos } from "../photos";
import { getVehicleBySlug, type Vehicle } from "../vehicles";
import { baselineKnowledgeArticles, publishedBaselineArticles } from "./baseline";
import { getKnowledgeCategory, knowledgeCategories, type KnowledgeCategory } from "./categories";
import {
  diagramMeta,
  isDiagramId,
  type DiagramId,
  type DiagramMeta,
} from "./diagram-meta";
import {
  computeReadingMinutes,
  formatArticleDate,
  isValidIsoDate,
  stripInlineMarkup,
} from "./format";
import {
  collectVehicleMentions,
  validateKnowledgeCollection,
  type KnowledgeIntegrityIssue,
} from "./validate";
import type {
  ArticlePhotoRef,
  ArticleReference,
  ContentType,
  Difficulty,
  KnowledgeArticle,
  KnowledgeCategoryId,
} from "./types";

export type { KnowledgeIntegrityIssue };

/* -------------------------------------------------------------------------- */
/* Raw collection                                                             */
/* -------------------------------------------------------------------------- */

function byOrder(a: KnowledgeArticle, b: KnowledgeArticle): number {
  return a.order - b.order || a.id.localeCompare(b.id);
}

/** Baseline published articles (the ten typed files, before CMS overlays). */
const publishedArticles: KnowledgeArticle[] = publishedBaselineArticles;

/* -------------------------------------------------------------------------- */
/* Resolved photos & heroes                                                   */
/* -------------------------------------------------------------------------- */

export interface ResolvedPhoto {
  src: string;
  aspect: number;
  caption: string;
  vehicleSlug: string;
  credit: {
    title: string;
    author: string;
    license: string;
    sourceUrl: string;
  };
}

function heroPhotoToRef(vehicleSlug: string, photo: "hero" | { gallery: number }): ArticlePhotoRef {
  return photo === "hero"
    ? { vehicleSlug, photo: "hero" }
    : { vehicleSlug, photo: "gallery", index: photo.gallery };
}

/** Resolves an article photo reference against the archive's existing photo
 *  credits. Returns `null` when the vehicle/photo cannot be found so callers
 *  can show a safe fallback instead of a broken image. */
export function resolvePhotoRef(ref: ArticlePhotoRef): ResolvedPhoto | null {
  const set = photos[ref.vehicleSlug];
  if (!set) return null;
  const raw = ref.photo === "hero" ? set.hero : set.gallery[ref.index];
  if (!raw) return null;
  return {
    src: raw.src,
    aspect: raw.aspect,
    caption: raw.caption,
    vehicleSlug: ref.vehicleSlug,
    credit: {
      title: raw.title,
      author: raw.author,
      license: raw.license,
      sourceUrl: raw.sourceUrl,
    },
  };
}

export type ResolvedHero =
  | {
      kind: "photo";
      photo: ResolvedPhoto;
      alt: string;
      caption: string;
      vehicleSlug: string;
      archiveNumber: string | null;
    }
  | {
      kind: "diagram";
      diagram: DiagramMeta;
      caption: string;
    }
  | {
      kind: "media";
      mediaId: string;
      src: string;
      width: number;
      height: number;
      aspect: number;
      alt: string;
      caption: string;
      credit?: string;
    };

export function resolveArticleHero(article: KnowledgeArticle): ResolvedHero | null {
  const hero = article.hero;
  if (!hero) return null;

  if (hero.kind === "photo") {
    const photo = resolvePhotoRef(heroPhotoToRef(hero.vehicleSlug, hero.photo));
    if (!photo) return null;
    const vehicle = getVehicleBySlug(hero.vehicleSlug);
    return {
      kind: "photo",
      photo,
      alt: hero.alt ?? photo.caption,
      caption: hero.caption ?? photo.caption,
      vehicleSlug: hero.vehicleSlug,
      archiveNumber: vehicle?.archiveNumber ?? null,
    };
  }

  if (hero.kind === "media") {
    if (!hero.src.startsWith("/media/") || !(hero.width > 0) || !(hero.height > 0)) return null;
    return {
      kind: "media",
      mediaId: hero.mediaId,
      src: hero.src,
      width: hero.width,
      height: hero.height,
      aspect: hero.width / hero.height,
      alt: hero.alt,
      caption: hero.caption ?? "",
      credit: hero.credit,
    };
  }

  if (!isDiagramId(hero.diagramId)) return null;
  const diagram = diagramMeta[hero.diagramId];
  return {
    kind: "diagram",
    diagram,
    caption: hero.caption ?? diagram.caption,
  };
}

export type CardVisual =
  | { kind: "photo"; src: string; alt: string; aspect: number }
  | { kind: "diagram"; diagramId: DiagramId; alt: string }
  | null;

/* -------------------------------------------------------------------------- */
/* Serializable card / search records                                         */
/* -------------------------------------------------------------------------- */

export interface KnowledgeCardData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  categoryId: KnowledgeCategoryId;
  categorySlug: string;
  categoryName: string;
  categoryLabel: string;
  categoryCode: string;
  subcategory: string;
  difficulty: Difficulty;
  contentType: ContentType;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  featured: boolean;
  hero: CardVisual;
}

export interface KnowledgeSearchItem extends KnowledgeCardData {
  /** Lower-case haystack combining every searchable metadata field. */
  searchText: string;
}

const FALLBACK_CATEGORY = knowledgeCategories[0];

function categoryFor(
  article: KnowledgeArticle,
  categories: KnowledgeCategory[] = knowledgeCategories,
): KnowledgeCategory {
  return (
    categories.find((category) => category.id === article.category) ??
    getKnowledgeCategory(article.category) ??
    FALLBACK_CATEGORY
  );
}

export function cardVisualFor(article: KnowledgeArticle): CardVisual {
  const hero = article.hero;
  if (!hero) return null;
  if (hero.kind === "photo") {
    const photo = resolvePhotoRef(heroPhotoToRef(hero.vehicleSlug, hero.photo));
    if (!photo) return null;
    return {
      kind: "photo",
      src: photo.src,
      alt: hero.alt ?? photo.caption,
      aspect: photo.aspect,
    };
  }
  if (hero.kind === "media") {
    if (!hero.src.startsWith("/media/") || !(hero.width > 0) || !(hero.height > 0)) return null;
    return {
      kind: "photo",
      src: hero.src,
      alt: hero.alt,
      aspect: hero.width / hero.height,
    };
  }
  if (!isDiagramId(hero.diagramId)) return null;
  const meta = diagramMeta[hero.diagramId];
  return { kind: "diagram", diagramId: meta.id, alt: meta.alt };
}

export function toKnowledgeCard(
  article: KnowledgeArticle,
  categories: KnowledgeCategory[] = knowledgeCategories,
): KnowledgeCardData {
  const category = categoryFor(article, categories);
  const publishedAt = isValidIsoDate(article.publishedAt) ? (article.publishedAt as string) : "";
  const updatedAt = isValidIsoDate(article.updatedAt) ? (article.updatedAt as string) : publishedAt;
  return {
    id: article.id,
    slug: article.slug,
    title: stripInlineMarkup(article.title),
    subtitle: stripInlineMarkup(article.subtitle),
    excerpt: stripInlineMarkup(article.excerpt),
    categoryId: category.id,
    categorySlug: category.slug,
    categoryName: category.name,
    categoryLabel: category.label,
    categoryCode: category.code,
    subcategory: article.subcategory,
    difficulty: article.difficulty,
    contentType: article.contentType,
    tags: [...article.tags],
    publishedAt,
    updatedAt,
    readingMinutes: computeReadingMinutes(article),
    featured: Boolean(article.featured),
    hero: cardVisualFor(article),
  };
}

function buildSearchText(
  article: KnowledgeArticle,
  card: KnowledgeCardData,
  categories: KnowledgeCategory[] = knowledgeCategories,
): string {
  const category = categoryFor(article, categories);
  const parts: string[] = [
    article.id,
    card.slug,
    card.title,
    card.subtitle,
    card.excerpt,
    card.subcategory,
    card.difficulty,
    card.contentType,
    category.name,
    category.label,
    category.code,
    ...article.tags,
    ...article.searchTerms,
    ...article.sections.map((section) => stripInlineMarkup(section.heading)),
    ...article.sections.map((section) => stripInlineMarkup(section.kicker)),
  ];
  return parts.join(" ").toLowerCase();
}

export function toKnowledgeSearchItem(
  article: KnowledgeArticle,
  categories: KnowledgeCategory[] = knowledgeCategories,
): KnowledgeSearchItem {
  const card = toKnowledgeCard(article, categories);
  return { ...card, searchText: buildSearchText(article, card, categories) };
}

export interface RelatedVehicleEntry {
  vehicle: Vehicle;
  reason: string;
}

/** Vehicles related to an article, resolved against the real archive. */
export function getRelatedVehiclesForArticle(article: KnowledgeArticle): RelatedVehicleEntry[] {
  const out: RelatedVehicleEntry[] = [];
  for (const [slug, reason] of collectVehicleMentions(article)) {
    const vehicle = getVehicleBySlug(slug);
    if (vehicle) out.push({ vehicle, reason });
  }
  return out;
}

/** 1-based citation numbers keyed by reference id, in declared order. */
export function getReferenceNumbers(article: KnowledgeArticle): Record<string, number> {
  const numbers: Record<string, number> = {};
  article.references.forEach((reference, index) => {
    numbers[reference.id] = index + 1;
  });
  return numbers;
}

/* -------------------------------------------------------------------------- */
/* Integrity validation (baseline typed archive)                              */
/* -------------------------------------------------------------------------- */

export const knowledgeIntegrityReport: KnowledgeIntegrityIssue[] = validateKnowledgeCollection(
  baselineKnowledgeArticles,
  publishedArticles,
);

if (process.env.NODE_ENV !== "production") {
  const errors = knowledgeIntegrityReport.filter((issue) => issue.severity === "error");
  if (errors.length > 0) {
    console.error(
      `[under-the-hood] ${errors.length} integrity error(s):\n` +
        errors.map((issue) => `- ${issue.article ?? "arsip"}: ${issue.message}`).join("\n"),
    );
  }
}

/** Re-exported for convenience so UI files only import from the archive. */
export { knowledgeCategories, diagramMeta, formatArticleDate, byOrder };
export type { ArticleReference, DiagramId, KnowledgeArticle, KnowledgeCategory };
export { baselineKnowledgeArticles, publishedBaselineArticles };
