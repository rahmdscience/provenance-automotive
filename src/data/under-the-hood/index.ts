import { photos } from "../photos";
import { getVehicleBySlug, vehicles, type Vehicle } from "../vehicles";
import { fourStrokeCycle } from "./articles/four-stroke-cycle";
import { torqueVsPower } from "./articles/torque-vs-power";
import { turboVsSupercharger } from "./articles/turbo-vs-supercharger";
import { drivetrainLayouts } from "./articles/drivetrain-layouts";
import { downforceAerodynamics } from "./articles/downforce-aerodynamics";
import { rotaryWankel } from "./articles/rotary-wankel";
import { homologationGroupA } from "./articles/homologation-group-a";
import { whatIsJdm } from "./articles/what-is-jdm";
import { chassisStructures } from "./articles/chassis-structures";
import { discBrakes } from "./articles/disc-brakes";
import { getKnowledgeCategory, knowledgeCategories, type KnowledgeCategory } from "./categories";
import {
  DIAGRAM_IDS,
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
import type {
  ArticleBlock,
  ArticlePhotoRef,
  ArticleReference,
  ContentType,
  Difficulty,
  KnowledgeArticle,
  KnowledgeCategoryId,
} from "./types";

/* -------------------------------------------------------------------------- */
/* Raw collection                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Every article in the local knowledge archive. Files are authored as typed
 * TypeScript data; no CMS or database is involved. Only `published` entries
 * leave this module — drafts stay inside the validation report.
 */
const allKnowledgeArticles: KnowledgeArticle[] = [
  fourStrokeCycle,
  torqueVsPower,
  turboVsSupercharger,
  drivetrainLayouts,
  downforceAerodynamics,
  rotaryWankel,
  homologationGroupA,
  whatIsJdm,
  chassisStructures,
  discBrakes,
];

function byOrder(a: KnowledgeArticle, b: KnowledgeArticle): number {
  return a.order - b.order || a.id.localeCompare(b.id);
}

const publishedArticles: KnowledgeArticle[] = allKnowledgeArticles
  .filter((article) => article.status === "published")
  .sort(byOrder);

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

function categoryFor(article: KnowledgeArticle): KnowledgeCategory {
  return getKnowledgeCategory(article.category) ?? FALLBACK_CATEGORY;
}

function cardVisualFor(article: KnowledgeArticle): CardVisual {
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
  if (!isDiagramId(hero.diagramId)) return null;
  const meta = diagramMeta[hero.diagramId];
  return { kind: "diagram", diagramId: meta.id, alt: meta.alt };
}

export function toKnowledgeCard(article: KnowledgeArticle): KnowledgeCardData {
  const category = categoryFor(article);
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

function buildSearchText(article: KnowledgeArticle, card: KnowledgeCardData): string {
  const category = categoryFor(article);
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

export function toKnowledgeSearchItem(article: KnowledgeArticle): KnowledgeSearchItem {
  const card = toKnowledgeCard(article);
  return { ...card, searchText: buildSearchText(article, card) };
}

/* -------------------------------------------------------------------------- */
/* Selectors                                                                  */
/* -------------------------------------------------------------------------- */

export function getKnowledgeArticles(): KnowledgeArticle[] {
  return publishedArticles;
}

export function getKnowledgeArticleBySlug(slug: string): KnowledgeArticle | undefined {
  return publishedArticles.find((article) => article.slug === slug);
}

export function getKnowledgeCategoryBySlug(slug: string): KnowledgeCategory | undefined {
  return knowledgeCategories.find((category) => category.slug === slug || category.id === slug);
}

export function getArticlesByKnowledgeCategory(categoryId: KnowledgeCategoryId): KnowledgeArticle[] {
  return publishedArticles.filter((article) => article.category === categoryId);
}

export interface KnowledgeCategorySummary {
  category: KnowledgeCategory;
  count: number;
  articles: KnowledgeArticle[];
}

export function getKnowledgeCategorySummaries(): KnowledgeCategorySummary[] {
  return knowledgeCategories.map((category) => {
    const articles = getArticlesByKnowledgeCategory(category.id);
    return { category, count: articles.length, articles };
  });
}

export function getFeaturedKnowledgeArticle(): KnowledgeArticle | undefined {
  return publishedArticles.find((article) => article.featured) ?? publishedArticles[0];
}

/** Newest by real publication date, optionally excluding one slug. */
export function getLatestKnowledgeArticles(limit = 4, excludeSlug?: string): KnowledgeArticle[] {
  return [...publishedArticles]
    .filter((article) => article.slug !== excludeSlug)
    .sort(
      (a, b) =>
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
        (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "") ||
        a.order - b.order,
    )
    .slice(0, limit);
}

export function getKnowledgeCardList(): KnowledgeCardData[] {
  return publishedArticles.map(toKnowledgeCard);
}

export function getKnowledgeSearchItems(): KnowledgeSearchItem[] {
  return publishedArticles.map(toKnowledgeSearchItem);
}

/** 1-based citation numbers keyed by reference id, in declared order. */
export function getReferenceNumbers(article: KnowledgeArticle): Record<string, number> {
  const numbers: Record<string, number> = {};
  article.references.forEach((reference, index) => {
    numbers[reference.id] = index + 1;
  });
  return numbers;
}

export function getKnowledgeStats(): {
  articles: number;
  categories: number;
  activeCategories: number;
  diagrams: number;
  sources: number;
} {
  const diagramIds = new Set<DiagramId>();
  const sourceUrls = new Set<string>();
  for (const article of publishedArticles) {
    if (article.hero?.kind === "diagram" && isDiagramId(article.hero.diagramId)) {
      diagramIds.add(article.hero.diagramId);
    }
    for (const section of article.sections) {
      for (const block of section.content) {
        if (block.type === "diagram" && isDiagramId(block.diagramId)) {
          diagramIds.add(block.diagramId);
        }
      }
    }
    for (const reference of article.references) {
      if (reference.url) sourceUrls.add(reference.url);
    }
  }
  const activeCategories = knowledgeCategories.filter(
    (category) => getArticlesByKnowledgeCategory(category.id).length > 0,
  ).length;
  return {
    articles: publishedArticles.length,
    categories: knowledgeCategories.length,
    activeCategories,
    diagrams: diagramIds.size,
    sources: sourceUrls.size,
  };
}

/* -------------------------------------------------------------------------- */
/* Article relations                                                          */
/* -------------------------------------------------------------------------- */

function blockInlineVehicleSlugs(block: ArticleBlock): string[] {
  if (block.type !== "paragraph" && block.type !== "note" && block.type !== "heading") return [];
  const text = block.type === "note" ? `${block.title}\n${block.text}` : block.text;
  return collectInlineVehicleSlugs(text);
}

function collectInlineVehicleSlugs(text: string): string[] {
  const slugs: string[] = [];
  for (const match of text.matchAll(/\[\[veh:([^|\]]+)(?:\|[^\]]+)?\]\]/g)) {
    slugs.push(match[1]);
  }
  return slugs;
}

function collectInlineArticleSlugs(text: string): string[] {
  const slugs: string[] = [];
  for (const match of text.matchAll(/\[\[art:([^|\]]+)(?:\|[^\]]+)?\]\]/g)) {
    slugs.push(match[1]);
  }
  return slugs;
}

function articleProseStrings(article: KnowledgeArticle): string[] {
  const strings: string[] = [...article.intro];
  for (const section of article.sections) {
    strings.push(section.heading);
    for (const block of section.content) strings.push(...blockTextStrings(block));
  }
  return strings;
}

/** Every human-readable string inside one block, used for integrity checks. */
function blockTextStrings(block: ArticleBlock): string[] {
  switch (block.type) {
    case "paragraph":
    case "heading":
      return [block.text];
    case "list":
      return [...block.items];
    case "image":
      return [block.alt, block.caption ?? ""];
    case "diagram":
      return [block.caption ?? ""];
    case "keyTakeaways":
      return [...block.items];
    case "formula":
      return [
        block.name,
        block.expression,
        block.note ?? "",
        ...block.variables.flatMap((variable) => [variable.symbol, variable.meaning, variable.unit ?? ""]),
      ];
    case "table":
      return [
        block.caption ?? "",
        block.note ?? "",
        ...block.columns,
        ...block.rows.flat(),
      ];
    case "steps":
      return [
        block.title ?? "",
        ...block.items.flatMap((item) => [item.title, item.text]),
      ];
    case "analogy":
      return [block.title, block.analogy, block.mapping, block.limit];
    case "application":
      return [block.title, block.text, ...(block.points ?? [])];
    case "note":
      return [block.title, block.text];
    case "glossary":
      return block.items.flatMap((item) => [item.term, item.definition]);
    case "relatedArticle":
    case "relatedVehicle":
      return [block.reason];
  }
}

/**
 * Vehicle ↔ knowledge relations are derived from explicit references:
 * `relatedVehicles`, application blocks, `relatedVehicle` blocks and inline
 * `[[veh:slug|label]]` links. Both directions read this same map, so a link
 * added on an article always appears on the vehicle page too.
 */
function collectVehicleMentions(article: KnowledgeArticle): Map<string, string> {
  const mentions = new Map<string, string>();
  const add = (slug: string, reason: string) => {
    if (!slug || mentions.has(slug)) return;
    if (!getVehicleBySlug(slug)) return;
    mentions.set(slug, reason);
  };

  for (const entry of article.relatedVehicles ?? []) add(entry.slug, entry.reason);

  for (const section of article.sections) {
    for (const block of section.content) {
      if (block.type === "application" && block.vehicleSlug) {
        add(block.vehicleSlug, `Contoh penerapan: ${stripInlineMarkup(block.title)}.`);
      }
      if (block.type === "relatedVehicle") add(block.slug, block.reason);
      for (const slug of blockInlineVehicleSlugs(block)) {
        add(slug, "Disebut dalam artikel ini.");
      }
    }
  }

  for (const text of article.intro) {
    for (const slug of collectInlineVehicleSlugs(text)) add(slug, "Disebut dalam artikel ini.");
  }

  return mentions;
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

export interface VehicleKnowledgeEntry {
  article: KnowledgeArticle;
  reason: string;
}

/** Reverse direction used on vehicle pages (RELATED KNOWLEDGE). */
export function getArticlesForVehicle(vehicleSlug: string): VehicleKnowledgeEntry[] {
  if (!getVehicleBySlug(vehicleSlug)) return [];
  const out: VehicleKnowledgeEntry[] = [];
  for (const article of publishedArticles) {
    const reason = collectVehicleMentions(article).get(vehicleSlug);
    if (reason) out.push({ article, reason });
  }
  return out;
}

export interface VehicleKnowledgeSummary {
  vehicle: Vehicle;
  entries: VehicleKnowledgeEntry[];
}

/** Archive vehicles that have at least one related knowledge file, in
 *  archive order. Used by the index page's vehicle cross-link section. */
export function getVehiclesWithKnowledge(): VehicleKnowledgeSummary[] {
  return vehicles
    .map((vehicle) => ({ vehicle, entries: getArticlesForVehicle(vehicle.slug) }))
    .filter((item) => item.entries.length > 0);
}

/** Up to `limit` related articles: explicit slugs first, then same-category
 *  fallback. Unknown or draft slugs are ignored so links never dangle. */
export function getRelatedKnowledgeArticles(article: KnowledgeArticle, limit = 3): KnowledgeArticle[] {
  const seen = new Set<string>([article.slug]);
  const out: KnowledgeArticle[] = [];
  const add = (slug: string) => {
    if (out.length >= limit || seen.has(slug)) return;
    const match = publishedArticles.find((candidate) => candidate.slug === slug);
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
    for (const candidate of publishedArticles) {
      if (candidate.category === article.category) add(candidate.slug);
    }
  }

  return out;
}

/** Previous/next in editorial archive order, wrapping at the ends. */
export function getKnowledgeArticleNeighbours(slug: string): {
  prev: KnowledgeArticle;
  next: KnowledgeArticle;
} | null {
  if (publishedArticles.length === 0) return null;
  const index = publishedArticles.findIndex((article) => article.slug === slug);
  const safe = index < 0 ? 0 : index;
  return {
    prev: publishedArticles[(safe - 1 + publishedArticles.length) % publishedArticles.length],
    next: publishedArticles[(safe + 1) % publishedArticles.length],
  };
}

/* -------------------------------------------------------------------------- */
/* Integrity validation                                                       */
/* -------------------------------------------------------------------------- */

export interface KnowledgeIntegrityIssue {
  severity: "error" | "warning";
  article?: string;
  message: string;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/** KaTeX treats unescaped braces as grouping; escaped braces are literal text. */
function hasBalancedBraces(tex: string): boolean {
  let depth = 0;
  for (let i = 0; i < tex.length; i += 1) {
    const char = tex[i];
    if (char === "\\") {
      i += 1;
      continue;
    }
    if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth < 0) return false;
    }
  }
  return depth === 0;
}

function latexIssue(tex: string): string | null {
  const trimmed = tex.trim();
  if (!trimmed) return "ekspresi LaTeX kosong";
  if (/\$/.test(trimmed)) return "memakai pembatas $ yang tidak didukung";
  if (/(^|[^\\])%/.test(trimmed)) return "mengandung karakter % mentah";
  if (!hasBalancedBraces(trimmed)) return "kurung kurawal tidak seimbang";
  return null;
}

/**
 * Validates ids, slugs, categories, dates, references, diagram ids, image
 * references, inline markers and internal links. Errors mean a published
 * article would contain a broken or dishonest reference; warnings cover softer
 * editorial gaps. Exposed for QA scripts and development diagnostics.
 */
export function validateKnowledgeArchive(): KnowledgeIntegrityIssue[] {
  const issues: KnowledgeIntegrityIssue[] = [];
  const error = (article: string | undefined, message: string) =>
    issues.push({ severity: "error", article, message });
  const warn = (article: string | undefined, message: string) =>
    issues.push({ severity: "warning", article, message });

  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const publishedSlugs = new Set(publishedArticles.map((article) => article.slug));

  for (const id of DIAGRAM_IDS) {
    const meta = diagramMeta[id];
    if (!meta.imageBase.startsWith("/images/under-the-hood/") || !meta.imageBase.endsWith("/diagram")) {
      error(undefined, `Path gambar diagram tidak lazim: ${id}`);
    }
    if (!Number.isInteger(meta.width) || meta.width <= 0 || !Number.isInteger(meta.height) || meta.height <= 0) {
      error(undefined, `Dimensi gambar diagram tidak valid: ${id}`);
    }
    if (!meta.alt.trim()) error(undefined, `Diagram tanpa alt text: ${id}`);
    if (!meta.caption.trim()) error(undefined, `Diagram tanpa caption: ${id}`);
  }

  for (const article of allKnowledgeArticles) {
    const label = article.id || article.slug || "(tanpa id)";
    const citedRefIds = new Set<string>();
    let interpretationCount = 0;

    if (seenIds.has(article.id)) error(label, `ID artikel duplikat: ${article.id}`);
    seenIds.add(article.id);
    if (seenSlugs.has(article.slug)) error(label, `Slug artikel duplikat: ${article.slug}`);
    seenSlugs.add(article.slug);

    if (!/^UTH-\d{3,}$/.test(article.id)) error(label, `Format ID tidak lazim: ${article.id}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
      error(label, `Slug bukan kebab-case: ${article.slug}`);
    }
    if (!getKnowledgeCategory(article.category)) {
      error(label, `Kategori tidak dikenal: ${article.category}`);
    }
    if (article.status !== "published" && article.status !== "draft") {
      error(label, `Status tidak dikenal: ${String(article.status)}`);
    }
    if (!Number.isFinite(article.order)) error(label, "Urutan artikel tidak valid.");
    if (!article.title.trim()) error(label, "Judul kosong.");
    if (!article.subtitle.trim()) error(label, "Subtitle kosong.");
    if (!article.excerpt.trim()) error(label, "Excerpt kosong.");
    if (article.tags.length === 0) warn(label, "Tidak ada tag topik.");
    if (!article.author) warn(label, "Penulis/kurator tidak dicantumkan.");

    if (article.status === "published") {
      if (!isValidIsoDate(article.publishedAt)) {
        error(label, `publishedAt tidak valid: ${String(article.publishedAt)}`);
      }
      if (article.updatedAt && !isValidIsoDate(article.updatedAt)) {
        error(label, `updatedAt tidak valid: ${article.updatedAt}`);
      }
      if (
        isValidIsoDate(article.publishedAt) &&
        isValidIsoDate(article.updatedAt) &&
        (article.updatedAt as string) < (article.publishedAt as string)
      ) {
        warn(label, "updatedAt lebih awal daripada publishedAt.");
      }
      if (!article.hero) warn(label, "Artikel diterbitkan tanpa hero.");
    } else if (article.publishedAt && !isValidIsoDate(article.publishedAt)) {
      error(label, `publishedAt draft tidak valid: ${article.publishedAt}`);
    }

    /* Hero */
    if (article.hero) {
      if (article.hero.kind === "photo") {
        const ref = heroPhotoToRef(article.hero.vehicleSlug, article.hero.photo);
        if (!getVehicleBySlug(article.hero.vehicleSlug)) {
          error(label, `Hero merujuk kendaraan tidak dikenal: ${article.hero.vehicleSlug}`);
        } else if (!resolvePhotoRef(ref)) {
          error(label, `Foto hero tidak ditemukan: ${article.hero.vehicleSlug}`);
        }
      } else if (!isDiagramId(article.hero.diagramId)) {
        error(label, `Diagram hero tidak dikenal: ${String(article.hero.diagramId)}`);
      }
    }

    /* References */
    const refIds = new Set<string>();
    for (const reference of article.references) {
      if (refIds.has(reference.id)) error(label, `ID referensi duplikat: ${reference.id}`);
      refIds.add(reference.id);
      if (!reference.title.trim()) error(label, `Referensi ${reference.id} tanpa judul.`);
      if (!isValidHttpUrl(reference.url)) {
        error(label, `URL referensi ${reference.id} tidak valid: ${reference.url}`);
      }
      if (reference.accessedAt && !isValidIsoDate(reference.accessedAt)) {
        error(label, `accessedAt referensi ${reference.id} tidak valid.`);
      }
      if (reference.publicationDate && /\d{4}/.test(reference.publicationDate) === false) {
        warn(label, `publicationDate referensi ${reference.id} tanpa tahun.`);
      }
    }
    if (article.references.length === 0) warn(label, "Artikel tanpa referensi.");

    /* Sections & blocks */
    const sectionIds = new Set<string>();
    if (article.sections.length === 0) error(label, "Artikel tidak memiliki section.");
    for (const section of article.sections) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(section.id)) {
        error(label, `Anchor section tidak valid: ${section.id}`);
      }
      if (sectionIds.has(section.id)) error(label, `Anchor section duplikat: ${section.id}`);
      sectionIds.add(section.id);
      if (!section.heading.trim()) error(label, `Section ${section.id} tanpa heading.`);
      if (!section.kicker.trim()) error(label, `Section ${section.id} tanpa kicker.`);

      for (const block of section.content) {
        if (block.type === "diagram" && !isDiagramId(block.diagramId)) {
          error(label, `Diagram tidak dikenal: ${String(block.diagramId)}`);
        }
        if (block.type === "image") {
          if (!getVehicleBySlug(block.photo.vehicleSlug)) {
            error(label, `Gambar merujuk kendaraan tidak dikenal: ${block.photo.vehicleSlug}`);
          } else if (!resolvePhotoRef(block.photo)) {
            error(label, `Foto tidak ditemukan: ${block.photo.vehicleSlug}`);
          }
          if (!block.alt.trim()) error(label, "Gambar tanpa alt text.");
        }
        if (block.type === "application" && block.vehicleSlug) {
          if (!getVehicleBySlug(block.vehicleSlug)) {
            error(label, `Application merujuk kendaraan tidak dikenal: ${block.vehicleSlug}`);
          }
        }
        if (block.type === "relatedVehicle" && !getVehicleBySlug(block.slug)) {
          error(label, `relatedVehicle tidak dikenal: ${block.slug}`);
        }
        if (block.type === "relatedArticle" && !publishedSlugs.has(block.slug)) {
          error(label, `relatedArticle tidak dikenal/draft: ${block.slug}`);
        }
        if (block.type === "table") {
          for (const row of block.rows) {
            if (row.length !== block.columns.length) {
              error(label, `Baris tabel tidak cocok dengan jumlah kolom di section ${section.id}.`);
            }
          }
        }
        if (block.type === "formula") {
          const expressionIssue = latexIssue(block.expression);
          if (expressionIssue) {
            error(label, `Ekspresi formula "${block.name}" di section ${section.id}: ${expressionIssue}.`);
          }
          for (const variable of block.variables) {
            const symbolIssue = latexIssue(variable.symbol);
            if (symbolIssue) {
              error(label, `Simbol formula "${block.name}" di section ${section.id}: ${symbolIssue}.`);
            }
          }
        }
        if (block.type === "analogy") {
          if (!block.analogy.trim()) error(label, `Analogi tanpa teks di section ${section.id}.`);
          if (!block.mapping.trim()) error(label, `Analogi tanpa pemetaan di section ${section.id}.`);
          if (!block.limit.trim()) error(label, `Analogi tanpa penjelasan batas di section ${section.id}.`);
        }
        if (block.type === "note" && block.variant === "interpretation") {
          interpretationCount += 1;
          if (!block.text.trim()) error(label, `Blok interpretasi editorial kosong di section ${section.id}.`);
        }
      }
    }

    /* Explicit relations */
    for (const slug of article.relatedArticles ?? []) {
      if (slug === article.slug) error(label, "Artikel merujuk dirinya sendiri di relatedArticles.");
      if (!publishedSlugs.has(slug)) error(label, `relatedArticles tidak dikenal/draft: ${slug}`);
    }
    for (const entry of article.relatedVehicles ?? []) {
      if (!getVehicleBySlug(entry.slug)) error(label, `relatedVehicles tidak dikenal: ${entry.slug}`);
      if (!entry.reason.trim()) error(label, `relatedVehicles ${entry.slug} tanpa alasan.`);
    }

    /* Inline markers */
    const prose = articleProseStrings(article);
    for (const text of prose) {
      for (const match of text.matchAll(/\[\[ref:([^\]]+)\]\]/g)) {
        if (!refIds.has(match[1])) {
          error(label, `Inline ref tidak ada di daftar referensi: ${match[1]}`);
        } else {
          citedRefIds.add(match[1]);
        }
      }
      const texMarkers = [...text.matchAll(/\[\[tex:([\s\S]*?)\]\]/g)];
      for (const match of texMarkers) {
        const issue = latexIssue(match[1]);
        if (issue) {
          error(label, `Inline LaTeX tidak valid: ${issue} (${match[0].slice(0, 60)}).`);
        }
      }
      if ((text.match(/\[\[tex:/g) ?? []).length > texMarkers.length) {
        error(label, "Penanda [[tex:...]] tidak ditutup atau rusak.");
      }
      for (const slug of collectInlineArticleSlugs(text)) {
        if (slug === article.slug) error(label, "Inline art merujuk artikel sendiri.");
        else if (!publishedSlugs.has(slug)) error(label, `Inline art tidak dikenal/draft: ${slug}`);
      }
      for (const slug of collectInlineVehicleSlugs(text)) {
        if (!getVehicleBySlug(slug)) error(label, `Inline veh tidak dikenal: ${slug}`);
      }
      for (const match of text.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
        if (!isValidHttpUrl(match[2])) error(label, `URL inline tidak valid: ${match[2]}`);
      }
      if (/lorem ipsum|\bTODO\b|\bTBD\b/i.test(text)) {
        error(label, "Teks mengandung placeholder (lorem ipsum/TODO/TBD).");
      }
    }

    for (const reference of article.references) {
      if (!citedRefIds.has(reference.id)) {
        error(label, `Referensi tidak dikutip di teks artikel: ${reference.id}`);
      }
    }
    if (interpretationCount === 0) {
      warn(label, "Tidak ada blok interpretasi editorial eksplisit (variant interpretation).");
    }
  }

  return issues;
}

export const knowledgeIntegrityReport = validateKnowledgeArchive();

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
export { knowledgeCategories, diagramMeta, formatArticleDate };
export type { ArticleReference, DiagramId, KnowledgeArticle, KnowledgeCategory };
