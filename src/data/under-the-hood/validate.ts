import { photos } from "../photos";
import { getVehicleBySlug } from "../vehicles";
import { getKnowledgeCategory } from "./categories";
import { DIAGRAM_IDS, diagramMeta, isDiagramId } from "./diagram-meta";
import { isValidIsoDate } from "./format";
import type { ArticleBlock, ArticlePhotoRef, KnowledgeArticle } from "./types";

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

function photoRefExists(ref: ArticlePhotoRef): boolean {
  const set = photos[ref.vehicleSlug];
  if (!set) return false;
  const raw = ref.photo === "hero" ? set.hero : set.gallery[ref.index];
  return Boolean(raw);
}

function heroPhotoRef(article: KnowledgeArticle): ArticlePhotoRef | null {
  if (article.hero?.kind !== "photo") return null;
  const { vehicleSlug, photo } = article.hero;
  return photo === "hero"
    ? { vehicleSlug, photo: "hero" }
    : { vehicleSlug, photo: "gallery", index: photo.gallery };
}

export function collectInlineVehicleSlugs(text: string): string[] {
  const slugs: string[] = [];
  for (const match of text.matchAll(/\[\[veh:([^|\]]+)(?:\|[^\]]+)?\]\]/g)) {
    slugs.push(match[1]);
  }
  return slugs;
}

export function collectInlineArticleSlugs(text: string): string[] {
  const slugs: string[] = [];
  for (const match of text.matchAll(/\[\[art:([^|\]]+)(?:\|[^\]]+)?\]\]/g)) {
    slugs.push(match[1]);
  }
  return slugs;
}

function blockInlineVehicleSlugs(block: ArticleBlock): string[] {
  if (block.type !== "paragraph" && block.type !== "note" && block.type !== "heading") return [];
  const text = block.type === "note" ? `${block.title}\n${block.text}` : block.text;
  return collectInlineVehicleSlugs(text);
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
      return [block.caption ?? "", block.note ?? "", ...block.columns, ...block.rows.flat()];
    case "steps":
      return [block.title ?? "", ...block.items.flatMap((item) => [item.title, item.text])];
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
export function collectVehicleMentions(article: KnowledgeArticle): Map<string, string> {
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
        add(block.vehicleSlug, `Contoh penerapan: ${stripInlineMarkupLite(block.title)}.`);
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

function stripInlineMarkupLite(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/\{\{([^|}]+)\|[^}]+\}\}/g, "$1")
    .replace(/\[\[ref:([^\]]+)\]\]/g, "")
    .replace(/\[\[(?:art|veh):([^|\]]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, "$1")
    .trim();
}

/** Validate the fixed diagram registry once. */
export function validateDiagramRegistry(): KnowledgeIntegrityIssue[] {
  const issues: KnowledgeIntegrityIssue[] = [];
  const error = (message: string) => issues.push({ severity: "error", message });
  for (const id of DIAGRAM_IDS) {
    const meta = diagramMeta[id];
    if (!meta.imageBase.startsWith("/images/under-the-hood/") || !meta.imageBase.endsWith("/diagram")) {
      error(`Path gambar diagram tidak lazim: ${id}`);
    }
    if (!Number.isInteger(meta.width) || meta.width <= 0 || !Number.isInteger(meta.height) || meta.height <= 0) {
      error(`Dimensi gambar diagram tidak valid: ${id}`);
    }
    if (!meta.alt.trim()) error(`Diagram tanpa alt text: ${id}`);
    if (!meta.caption.trim()) error(`Diagram tanpa caption: ${id}`);
  }
  return issues;
}

export interface ArticleValidationOptions {
  /** Every slug a reader can currently reach (baseline + CMS published/scheduled-due). */
  publishedSlugs: Set<string>;
  /** Slugs that exist at all (used for softer draft diagnostics). */
  knownSlugs?: Set<string>;
  /** When true, a scheduled article's date is part of the candidate publication state. */
  treatScheduledAsPublished?: boolean;
}

/** Validates one article's structure, references, diagrams, formulas and links. */
export function validateKnowledgeArticle(
  article: KnowledgeArticle,
  options: ArticleValidationOptions,
): KnowledgeIntegrityIssue[] {
  const issues: KnowledgeIntegrityIssue[] = [];
  const error = (message: string) => issues.push({ severity: "error", article: article.id || article.slug || "(tanpa id)", message });
  const warn = (message: string) => issues.push({ severity: "warning", article: article.id || article.slug || "(tanpa id)", message });
  const publishedSlugs = options.publishedSlugs;

  const label = article.id || article.slug || "(tanpa id)";
  const citedRefIds = new Set<string>();
  let interpretationCount = 0;

  if (!/^UTH-\d{3,}$/.test(article.id)) error(`Format ID tidak lazim: ${article.id}`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    error(`Slug bukan kebab-case: ${article.slug}`);
  }
  if (!getKnowledgeCategory(article.category)) {
    error(`Kategori tidak dikenal: ${article.category}`);
  }
  if (
    article.status !== "published" &&
    article.status !== "draft" &&
    article.status !== "scheduled"
  ) {
    error(`Status tidak dikenal: ${String(article.status)}`);
  }
  if (!Number.isFinite(article.order)) error("Urutan artikel tidak valid.");
  if (!article.title.trim()) error("Judul kosong.");
  if (!article.subtitle.trim()) error("Subtitle kosong.");
  if (!article.excerpt.trim()) error("Excerpt kosong.");
  if (article.tags.length === 0) warn("Tidak ada tag topik.");
  if (!article.author) warn("Penulis/kurator tidak dicantumkan.");

  if (article.status === "published") {
    if (!isValidIsoDate(article.publishedAt)) {
      error(`publishedAt tidak valid: ${String(article.publishedAt)}`);
    }
    if (article.updatedAt && !isValidIsoDate(article.updatedAt)) {
      error(`updatedAt tidak valid: ${article.updatedAt}`);
    }
    if (
      isValidIsoDate(article.publishedAt) &&
      isValidIsoDate(article.updatedAt) &&
      (article.updatedAt as string) < (article.publishedAt as string)
    ) {
      warn("updatedAt lebih awal daripada publishedAt.");
    }
    if (!article.hero) warn("Artikel diterbitkan tanpa hero.");
  } else if (article.status === "scheduled") {
    const when = article.scheduledAt ? new Date(article.scheduledAt) : null;
    if (!when || Number.isNaN(when.getTime())) {
      error(`scheduledAt tidak valid: ${String(article.scheduledAt)}`);
    }
    if (article.publishedAt && !isValidIsoDate(article.publishedAt)) {
      error(`publishedAt artikel terjadwal tidak valid: ${String(article.publishedAt)}`);
    }
    if (!article.hero) warn("Artikel terjadwal tanpa hero.");
  } else if (article.publishedAt && !isValidIsoDate(article.publishedAt)) {
    error(`publishedAt draft tidak valid: ${article.publishedAt}`);
  }
  if (label !== article.id) {
    /* label kept for readable branch symmetry */
  }

  /* Hero */
  if (article.hero) {
    if (article.hero.kind === "photo") {
      const ref = heroPhotoRef(article);
      if (!ref || !getVehicleBySlug(article.hero.vehicleSlug)) {
        error(`Hero merujuk kendaraan tidak dikenal: ${article.hero.vehicleSlug}`);
      } else if (!photoRefExists(ref)) {
        error(`Foto hero tidak ditemukan: ${article.hero.vehicleSlug}`);
      }
    } else if (article.hero.kind === "diagram") {
      if (!isDiagramId(article.hero.diagramId)) {
        error(`Diagram hero tidak dikenal: ${String(article.hero.diagramId)}`);
      }
    } else if (article.hero.kind === "media") {
      if (!article.hero.src.startsWith("/media/")) error("Hero media harus memakai berkas /media/…");
      if (!article.hero.alt.trim()) error("Hero media tanpa alt text.");
      if (!(article.hero.width > 0) || !(article.hero.height > 0)) error("Dimensi hero media tidak valid.");
    }
  }

  /* References */
  const refIds = new Set<string>();
  for (const reference of article.references) {
    if (refIds.has(reference.id)) error(`ID referensi duplikat: ${reference.id}`);
    refIds.add(reference.id);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(reference.id)) {
      warn(`ID referensi sebaiknya kebab-case: ${reference.id}`);
    }
    if (!reference.title.trim()) error(`Referensi ${reference.id} tanpa judul.`);
    if (!isValidHttpUrl(reference.url)) {
      error(`URL referensi ${reference.id} tidak valid: ${reference.url}`);
    }
    if (reference.accessedAt && !isValidIsoDate(reference.accessedAt)) {
      error(`accessedAt referensi ${reference.id} tidak valid.`);
    }
    if (reference.publicationDate && /\d{4}/.test(reference.publicationDate) === false) {
      warn(`publicationDate referensi ${reference.id} tanpa tahun.`);
    }
  }
  if (article.references.length === 0) warn("Artikel tanpa referensi.");

  /* Sections & blocks */
  const sectionIds = new Set<string>();
  if (article.sections.length === 0) error("Artikel tidak memiliki section.");
  for (const section of article.sections) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(section.id)) {
      error(`Anchor section tidak valid: ${section.id}`);
    }
    if (sectionIds.has(section.id)) error(`Anchor section duplikat: ${section.id}`);
    sectionIds.add(section.id);
    if (!section.heading.trim()) error(`Section ${section.id} tanpa heading.`);
    if (!section.kicker.trim()) error(`Section ${section.id} tanpa kicker.`);

    for (const block of section.content) {
      if (block.type === "diagram" && !isDiagramId(block.diagramId)) {
        error(`Diagram tidak dikenal: ${String(block.diagramId)}`);
      }
      if (block.type === "image") {
        if (block.media) {
          if (!block.media.src.startsWith("/media/")) error("Gambar media harus memakai berkas /media/…");
          if (!(block.media.width > 0) || !(block.media.height > 0)) error("Dimensi gambar media tidak valid.");
          if (!block.alt.trim()) error("Gambar tanpa alt text.");
        } else if (block.photo) {
          if (!getVehicleBySlug(block.photo.vehicleSlug)) {
            error(`Gambar merujuk kendaraan tidak dikenal: ${block.photo.vehicleSlug}`);
          } else if (!photoRefExists(block.photo)) {
            error(`Foto tidak ditemukan: ${block.photo.vehicleSlug}`);
          }
          if (!block.alt.trim()) error("Gambar tanpa alt text.");
        } else {
          error("Blok gambar tidak memiliki sumber foto atau media.");
        }
      }
      if (block.type === "application" && block.vehicleSlug) {
        if (!getVehicleBySlug(block.vehicleSlug)) {
          error(`Application merujuk kendaraan tidak dikenal: ${block.vehicleSlug}`);
        }
      }
      if (block.type === "relatedVehicle" && !getVehicleBySlug(block.slug)) {
        error(`relatedVehicle tidak dikenal: ${block.slug}`);
      }
      if (block.type === "relatedArticle") {
        if (block.slug === article.slug) {
          error("Blok relatedArticle merujuk artikel sendiri.");
        } else if (!publishedSlugs.has(block.slug)) {
          error(`relatedArticle tidak dikenal/draft: ${block.slug}`);
        } else if (!block.reason.trim()) {
          warn(`relatedArticle ${block.slug} tanpa alasan.`);
        }
      }
      if (block.type === "table") {
        for (const row of block.rows) {
          if (row.length !== block.columns.length) {
            error(`Baris tabel tidak cocok dengan jumlah kolom di section ${section.id}.`);
          }
        }
      }
      if (block.type === "formula") {
        const expressionIssue = latexIssue(block.expression);
        if (expressionIssue) {
          error(`Ekspresi formula "${block.name}" di section ${section.id}: ${expressionIssue}.`);
        }
        for (const variable of block.variables) {
          const symbolIssue = latexIssue(variable.symbol);
          if (symbolIssue) {
            error(`Simbol formula "${block.name}" di section ${section.id}: ${symbolIssue}.`);
          }
        }
      }
      if (block.type === "analogy") {
        if (!block.analogy.trim()) error(`Analogi tanpa teks di section ${section.id}.`);
        if (!block.mapping.trim()) error(`Analogi tanpa pemetaan di section ${section.id}.`);
        if (!block.limit.trim()) error(`Analogi tanpa penjelasan batas di section ${section.id}.`);
      }
      if (block.type === "note" && block.variant === "interpretation") {
        interpretationCount += 1;
        if (!block.text.trim()) error(`Blok interpretasi editorial kosong di section ${section.id}.`);
      }
    }
  }

  /* Explicit relations */
  for (const slug of article.relatedArticles ?? []) {
    if (slug === article.slug) error("Artikel merujuk dirinya sendiri di relatedArticles.");
    if (!publishedSlugs.has(slug)) error(`relatedArticles tidak dikenal/draft: ${slug}`);
  }
  for (const entry of article.relatedVehicles ?? []) {
    if (!getVehicleBySlug(entry.slug)) error(`relatedVehicles tidak dikenal: ${entry.slug}`);
    if (!entry.reason.trim()) error(`relatedVehicles ${entry.slug} tanpa alasan.`);
  }

  /* Inline markers */
  const prose = articleProseStrings(article);
  for (const text of prose) {
    for (const match of text.matchAll(/\[\[ref:([^\]]+)\]\]/g)) {
      if (!refIds.has(match[1])) {
        error(`Inline ref tidak ada di daftar referensi: ${match[1]}`);
      } else {
        citedRefIds.add(match[1]);
      }
    }
    const texMarkers = [...text.matchAll(/\[\[tex:([\s\S]*?)\]\]/g)];
    for (const match of texMarkers) {
      const issue = latexIssue(match[1]);
      if (issue) {
        error(`Inline LaTeX tidak valid: ${issue} (${match[0].slice(0, 60)}).`);
      }
    }
    if ((text.match(/\[\[tex:/g) ?? []).length > texMarkers.length) {
      error("Penanda [[tex:...]] tidak ditutup atau rusak.");
    }
    for (const slug of collectInlineArticleSlugs(text)) {
      if (slug === article.slug) error("Inline art merujuk artikel sendiri.");
      else if (!publishedSlugs.has(slug)) error(`Inline art tidak dikenal/draft: ${slug}`);
    }
    for (const slug of collectInlineVehicleSlugs(text)) {
      if (!getVehicleBySlug(slug)) error(`Inline veh tidak dikenal: ${slug}`);
    }
    for (const match of text.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
      if (!isValidHttpUrl(match[2])) error(`URL inline tidak valid: ${match[2]}`);
    }
    if (/lorem ipsum|\bTODO\b|\bTBD\b/i.test(text)) {
      error("Teks mengandung placeholder (lorem ipsum/TODO/TBD).");
    }
  }

  for (const reference of article.references) {
    if (!citedRefIds.has(reference.id)) {
      error(`Referensi tidak dikutip di teks artikel: ${reference.id}`);
    }
  }
  if (interpretationCount === 0) {
    warn("Tidak ada blok interpretasi editorial eksplisit (variant interpretation).");
  }

  return issues;
}

/**
 * Validates ids, slugs, categories, dates, references, diagram ids, image
 * references, inline markers and internal links across a collection. Errors
 * mean a published article would contain a broken or dishonest reference;
 * warnings cover softer editorial gaps.
 */
export function validateKnowledgeCollection(
  articles: KnowledgeArticle[],
  publishedArticles: KnowledgeArticle[],
): KnowledgeIntegrityIssue[] {
  const issues: KnowledgeIntegrityIssue[] = [...validateDiagramRegistry()];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const publishedSlugs = new Set(publishedArticles.map((article) => article.slug));

  for (const article of articles) {
    const label = article.id || article.slug || "(tanpa id)";
    if (seenIds.has(article.id)) {
      issues.push({ severity: "error", article: label, message: `ID artikel duplikat: ${article.id}` });
    }
    seenIds.add(article.id);
    if (seenSlugs.has(article.slug)) {
      issues.push({ severity: "error", article: label, message: `Slug artikel duplikat: ${article.slug}` });
    }
    seenSlugs.add(article.slug);
    issues.push(...validateKnowledgeArticle(article, { publishedSlugs }));
  }

  return issues;
}
