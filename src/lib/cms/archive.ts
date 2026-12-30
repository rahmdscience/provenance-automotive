import { cache } from "react";
import { connection } from "next/server";
import { getVehicleBySlug, vehicles, type Vehicle } from "@/data/vehicles";
import { baselineKnowledgeArticles, byOrder } from "@/data/under-the-hood";
import { knowledgeCategories, type KnowledgeCategory } from "@/data/under-the-hood/categories";
import { isDiagramId, type DiagramId } from "@/data/under-the-hood/diagram-meta";
import { isValidIsoDate } from "@/data/under-the-hood/format";
import {
  toKnowledgeCard,
  toKnowledgeSearchItem,
  type KnowledgeCardData,
  type KnowledgeSearchItem,
} from "@/data/under-the-hood";
import { collectVehicleMentions } from "@/data/under-the-hood/validate";
import type {
  KnowledgeArticle,
  KnowledgeCategoryId,
} from "@/data/under-the-hood/types";
import { DOCUMENT_KINDS, listDocuments } from "./store";

export interface KnowledgeArchive {
  articles: KnowledgeArticle[];
  categories: KnowledgeCategory[];
  generatedAt: string;
}

function isValidSchedule(iso?: string): boolean {
  if (!iso) return false;
  const time = new Date(iso).getTime();
  return Number.isFinite(time);
}

/** Whether an article is visible to readers right now. */
export function isArticlePubliclyVisible(article: KnowledgeArticle, now = Date.now()): boolean {
  if (article.status === "published") return true;
  if (article.status === "scheduled") {
    if (!isValidSchedule(article.scheduledAt)) return false;
    return new Date(article.scheduledAt as string).getTime() <= now;
  }
  return false;
}

/** Converts a due scheduled article into its reader-facing published shape. */
export function toPublicArticle(article: KnowledgeArticle, now = Date.now()): KnowledgeArticle {
  if (article.status !== "scheduled" || !isArticlePubliclyVisible(article, now)) return article;
  const scheduledDate = (article.scheduledAt ?? "").slice(0, 10);
  const publishedAt = isValidIsoDate(article.publishedAt)
    ? article.publishedAt
    : isValidIsoDate(scheduledDate)
      ? scheduledDate
      : article.publishedAt;
  const updatedAt = isValidIsoDate(article.updatedAt) ? article.updatedAt : publishedAt;
  return {
    ...article,
    status: "published",
    publishedAt,
    updatedAt,
    scheduledAt: undefined,
  };
}

/** Merge editable category overrides onto the seven fixed categories. */
function mergeCategories(
  overrides: Map<string, Partial<KnowledgeCategory>>,
): KnowledgeCategory[] {
  return knowledgeCategories.map((category) => {
    const override = overrides.get(category.id);
    if (!override) return category;
    return {
      ...category,
      name: typeof override.name === "string" && override.name.trim() ? override.name : category.name,
      label: typeof override.label === "string" && override.label.trim() ? override.label : category.label,
      jp: typeof override.jp === "string" ? override.jp : category.jp,
      description:
        typeof override.description === "string" && override.description.trim()
          ? override.description
          : category.description,
      blurb: typeof override.blurb === "string" && override.blurb.trim() ? override.blurb : category.blurb,
      topics: Array.isArray(override.topics) && override.topics.length > 0 ? override.topics : category.topics,
    };
  });
}

/**
 * Loads the reader-facing archive at request time: baseline typed articles
 * overlaid with CMS edits, plus new CMS articles whose workflow status is
 * `published` or `scheduled` and already due. Drafts and future releases never
 * leave this function.
 */
export const loadKnowledgeArchive = cache(async (): Promise<KnowledgeArchive> => {
  await connection();
  const now = Date.now();
  const [articleDocs, categoryDocs] = await Promise.all([
    listDocuments<KnowledgeArticle>(DOCUMENT_KINDS.article),
    listDocuments<Partial<KnowledgeCategory> & { id?: string }>(DOCUMENT_KINDS.category),
  ]);

  const docsById = new Map(articleDocs.map((doc) => [doc.id, doc.data]));
  const candidates: KnowledgeArticle[] = [];
  for (const baseline of baselineKnowledgeArticles) {
    const override = docsById.get(baseline.id);
    candidates.push(override && typeof override === "object" && "sections" in override ? override : baseline);
    docsById.delete(baseline.id);
  }
  for (const doc of articleDocs) {
    if (docsById.has(doc.id) && doc.data && typeof doc.data === "object") {
      candidates.push(doc.data);
    }
  }

  const seenSlugs = new Set<string>();
  const articles = candidates
    .filter((article) => article && typeof article === "object" && typeof article.slug === "string")
    .filter((article) => isArticlePubliclyVisible(article, now))
    .map((article) => toPublicArticle(article, now))
    .filter((article) => {
      if (seenSlugs.has(article.slug)) return false;
      seenSlugs.add(article.slug);
      return true;
    })
    .sort(byOrder);

  const categoryOverrides = new Map<string, Partial<KnowledgeCategory>>();
  for (const doc of categoryDocs) {
    if (doc.data) categoryOverrides.set(doc.id, doc.data);
  }
  const categories = mergeCategories(categoryOverrides);

  return { articles, categories, generatedAt: new Date(now).toISOString() };
});

/* -------------------------------------------------------------------------- */
/* Live selectors (request-time, CMS-aware)                                   */
/* -------------------------------------------------------------------------- */

export async function getKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  return (await loadKnowledgeArchive()).articles;
}

export async function getKnowledgeArticleBySlug(slug: string): Promise<KnowledgeArticle | undefined> {
  const { articles } = await loadKnowledgeArchive();
  return articles.find((article) => article.slug === slug);
}

export async function getKnowledgeCategoryBySlug(slug: string): Promise<KnowledgeCategory | undefined> {
  const { categories } = await loadKnowledgeArchive();
  return categories.find((category) => category.slug === slug || category.id === slug);
}

export async function getArticlesByKnowledgeCategory(
  categoryId: KnowledgeCategoryId,
): Promise<KnowledgeArticle[]> {
  const { articles } = await loadKnowledgeArchive();
  return articles.filter((article) => article.category === categoryId);
}

export interface KnowledgeCategorySummary {
  category: KnowledgeCategory;
  count: number;
  articles: KnowledgeArticle[];
}

export async function getKnowledgeCategorySummaries(): Promise<KnowledgeCategorySummary[]> {
  const { articles, categories } = await loadKnowledgeArchive();
  return categories.map((category) => {
    const categoryArticles = articles.filter((article) => article.category === category.id);
    return { category, count: categoryArticles.length, articles: categoryArticles };
  });
}

export async function getFeaturedKnowledgeArticle(): Promise<KnowledgeArticle | undefined> {
  const { articles } = await loadKnowledgeArchive();
  return articles.find((article) => article.featured) ?? articles[0];
}

export async function getLatestKnowledgeArticles(
  limit = 4,
  excludeSlug?: string,
): Promise<KnowledgeArticle[]> {
  const { articles } = await loadKnowledgeArchive();
  return [...articles]
    .filter((article) => article.slug !== excludeSlug)
    .sort(
      (a, b) =>
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
        (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "") ||
        a.order - b.order,
    )
    .slice(0, limit);
}

export async function getKnowledgeCardList(): Promise<KnowledgeCardData[]> {
  const { articles, categories } = await loadKnowledgeArchive();
  return articles.map((article) => toKnowledgeCard(article, categories));
}

export async function getKnowledgeSearchItems(): Promise<KnowledgeSearchItem[]> {
  const { articles, categories } = await loadKnowledgeArchive();
  return articles.map((article) => toKnowledgeSearchItem(article, categories));
}

export interface KnowledgeStats {
  articles: number;
  categories: number;
  activeCategories: number;
  diagrams: number;
  sources: number;
}

export async function getKnowledgeStats(): Promise<KnowledgeStats> {
  const { articles, categories } = await loadKnowledgeArchive();
  const diagramIds = new Set<DiagramId>();
  const sourceUrls = new Set<string>();
  for (const article of articles) {
    if (article.hero?.kind === "diagram" && isDiagramId(article.hero.diagramId)) {
      diagramIds.add(article.hero.diagramId);
    }
    for (const section of article.sections) {
      for (const block of section.content) {
        if (block.type === "diagram" && isDiagramId(block.diagramId)) diagramIds.add(block.diagramId);
      }
    }
    for (const reference of article.references) {
      if (reference.url) sourceUrls.add(reference.url);
    }
  }
  const activeCategories = categories.filter((category) =>
    articles.some((article) => article.category === category.id),
  ).length;
  return {
    articles: articles.length,
    categories: categories.length,
    activeCategories,
    diagrams: diagramIds.size,
    sources: sourceUrls.size,
  };
}

export interface VehicleKnowledgeEntry {
  article: KnowledgeArticle;
  reason: string;
}

export async function getArticlesForVehicle(vehicleSlug: string): Promise<VehicleKnowledgeEntry[]> {
  if (!getVehicleBySlug(vehicleSlug)) return [];
  const { articles } = await loadKnowledgeArchive();
  const out: VehicleKnowledgeEntry[] = [];
  for (const article of articles) {
    const reason = collectVehicleMentions(article).get(vehicleSlug);
    if (reason) out.push({ article, reason });
  }
  return out;
}

export interface VehicleKnowledgeSummary {
  vehicle: Vehicle;
  entries: VehicleKnowledgeEntry[];
}

export async function getVehiclesWithKnowledge(): Promise<VehicleKnowledgeSummary[]> {
  const { articles } = await loadKnowledgeArchive();
  return vehicles
    .map((vehicle) => {
      const entries: VehicleKnowledgeEntry[] = [];
      for (const article of articles) {
        const reason = collectVehicleMentions(article).get(vehicle.slug);
        if (reason) entries.push({ article, reason });
      }
      return { vehicle, entries };
    })
    .filter((item) => item.entries.length > 0);
}

export async function getRelatedKnowledgeArticles(
  article: KnowledgeArticle,
  limit = 3,
): Promise<KnowledgeArticle[]> {
  const { articles } = await loadKnowledgeArchive();
  const seen = new Set<string>([article.slug]);
  const out: KnowledgeArticle[] = [];
  const add = (slug: string) => {
    if (out.length >= limit || seen.has(slug)) return;
    const match = articles.find((candidate) => candidate.slug === slug);
    if (!match) return;
    seen.add(slug);
    out.push(match);
  };

  for (const slug of article.relatedArticles ?? []) add(slug);
  for (const section of article.sections) {
    for (const block of section.content) {
      if (block.type === "relatedArticle") add(block.slug);
    }
  }
  if (out.length < limit) {
    for (const candidate of articles) {
      if (candidate.category === article.category) add(candidate.slug);
    }
  }
  return out;
}

export async function getKnowledgeArticleNeighbours(
  slug: string,
): Promise<{ prev: KnowledgeArticle; next: KnowledgeArticle } | null> {
  const { articles } = await loadKnowledgeArchive();
  if (articles.length === 0) return null;
  const index = articles.findIndex((article) => article.slug === slug);
  const safe = index < 0 ? 0 : index;
  return {
    prev: articles[(safe - 1 + articles.length) % articles.length],
    next: articles[(safe + 1) % articles.length],
  };
}

export { isPublishedKnowledgeSlug } from "./public-check";
