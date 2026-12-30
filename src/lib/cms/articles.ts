import { baselineKnowledgeArticles, byOrder } from "@/data/under-the-hood";
import { knowledgeCategories, type KnowledgeCategory } from "@/data/under-the-hood/categories";
import { isValidIsoDate } from "@/data/under-the-hood/format";
import type {
  ArticleStatus,
  KnowledgeArticle,
  KnowledgeCategoryId,
} from "@/data/under-the-hood/types";
import {
  validateKnowledgeArticle,
  type KnowledgeIntegrityIssue,
} from "@/data/under-the-hood/validate";
import { getMediaAsset } from "./media";
import { loadKnowledgeArchive } from "./archive";
import {
  DOCUMENT_KINDS,
  deleteDocument,
  getDocument,
  listDocuments,
  putDocument,
  type StoredDocument,
} from "./store";

export function isBaselineArticleId(id: string): boolean {
  return baselineKnowledgeArticles.some((article) => article.id === id);
}

export function getBaselineArticle(id: string): KnowledgeArticle | undefined {
  return baselineKnowledgeArticles.find((article) => article.id === id);
}

export interface AdminArticleSummary {
  article: KnowledgeArticle;
  isBaseline: boolean;
  hasOverride: boolean;
  updatedAt: string;
  errorCount: number;
}

export interface AdminArticleRecord extends AdminArticleSummary {
  validation: ArticleValidationResult;
}

export type AdminSaveMode = "keep" | "draft" | "publish" | "schedule";

export interface ArticleValidationResult {
  errors: KnowledgeIntegrityIssue[];
  warnings: KnowledgeIntegrityIssue[];
}

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

/* -------------------------------------------------------------------------- */
/* Reading                                                                    */
/* -------------------------------------------------------------------------- */

async function readDocuments(): Promise<{
  docs: StoredDocument<KnowledgeArticle>[];
  byId: Map<string, StoredDocument<KnowledgeArticle>>;
}> {
  const docs = await listDocuments<KnowledgeArticle>(DOCUMENT_KINDS.article);
  return { docs, byId: new Map(docs.map((doc) => [doc.id, doc])) };
}

/** All articles known to the editorial desk: baseline + CMS new + overrides. */
export async function listAdminArticleRecords(): Promise<AdminArticleRecord[]> {
  const { docs, byId } = await readDocuments();
  const articles: Array<{ article: KnowledgeArticle; isBaseline: boolean; hasOverride: boolean; updatedAt: string }> = [];

  for (const baseline of baselineKnowledgeArticles) {
    const doc = byId.get(baseline.id);
    const override = doc?.data && typeof doc.data === "object" ? doc.data : undefined;
    articles.push({
      article: override ?? baseline,
      isBaseline: true,
      hasOverride: Boolean(override),
      updatedAt: doc?.updatedAt ?? baseline.updatedAt ?? baseline.publishedAt ?? "",
    });
    byId.delete(baseline.id);
  }

  for (const doc of docs) {
    if (!byId.has(doc.id)) continue;
    if (!doc.data || typeof doc.data !== "object") continue;
    byId.delete(doc.id);
    articles.push({
      article: doc.data,
      isBaseline: false,
      hasOverride: true,
      updatedAt: doc.updatedAt,
    });
  }

  articles.sort((a, b) => byOrder(a.article, b.article));

  const records: AdminArticleRecord[] = [];
  for (const item of articles) {
    const validation = await validateAdminArticle(item.article, item.article.status === "draft" ? "draft" : "public");
    records.push({
      ...item,
      errorCount: validation.errors.length,
      validation,
    });
  }
  return records;
}

export async function listAdminArticleSummaries(): Promise<AdminArticleSummary[]> {
  const records = await listAdminArticleRecords();
  return records.map((record) => ({
    article: record.article,
    isBaseline: record.isBaseline,
    hasOverride: record.hasOverride,
    updatedAt: record.updatedAt,
    errorCount: record.errorCount,
  }));
}

export async function getAdminArticleRecord(id: string): Promise<AdminArticleRecord | null> {
  const doc = await getDocument<KnowledgeArticle>(DOCUMENT_KINDS.article, id);
  const baseline = getBaselineArticle(id);
  if (!doc?.data && !baseline) return null;
  const article = doc?.data ?? baseline!;
  const validation = await validateAdminArticle(article, article.status === "draft" ? "draft" : "public");
  return {
    article,
    isBaseline: Boolean(baseline),
    hasOverride: Boolean(doc?.data),
    updatedAt: doc?.updatedAt ?? article.updatedAt ?? article.publishedAt ?? "",
    errorCount: validation.errors.length,
    validation,
  };
}

export async function getAdminArticleForPreview(id: string): Promise<KnowledgeArticle | null> {
  const doc = await getDocument<KnowledgeArticle>(DOCUMENT_KINDS.article, id);
  if (doc?.data) return doc.data;
  return getBaselineArticle(id) ?? null;
}

/* -------------------------------------------------------------------------- */
/* Validation                                                                 */
/* -------------------------------------------------------------------------- */

export async function validateAdminArticle(
  article: KnowledgeArticle,
  target: "draft" | "public",
): Promise<ArticleValidationResult> {
  const { articles: publicArticles } = await loadKnowledgeArchive();
  const publicSlugs = new Set(publicArticles.map((entry) => entry.slug));
  if (target === "public") publicSlugs.add(article.slug);
  else publicSlugs.add(article.slug);

  const issues = validateKnowledgeArticle(article, { publishedSlugs: publicSlugs });

  // Slug collisions across baseline + every CMS document (including drafts).
  const docs = await listDocuments<KnowledgeArticle>(DOCUMENT_KINDS.article);
  const candidates: Array<{ id: string; slug: string }> = [
    ...baselineKnowledgeArticles.map((entry) => ({ id: entry.id, slug: entry.slug })),
  ];
  for (const doc of docs) {
    const existingSlug = doc.slug ?? doc.data?.slug ?? "";
    if (doc.id === article.id) {
      candidates.push({ id: doc.id, slug: article.slug });
    } else if (existingSlug) {
      candidates.push({ id: doc.id, slug: existingSlug });
    }
  }
  // Remove old slug of this CMS document and baseline entry for the same id.
  const others = candidates.filter((entry) => entry.id !== article.id);
  const baselineSelf = getBaselineArticle(article.id);
  if (baselineSelf && article.slug === baselineSelf.slug) {
    // Same id keeps its own slug; already excluded above.
  }
  if (others.some((entry) => entry.slug === article.slug)) {
    issues.push({
      severity: "error",
      article: article.id,
      message: `Slug sudah dipakai artikel lain: ${article.slug}`,
    });
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    if (!issues.some((issue) => issue.message.includes("Slug bukan kebab-case"))) {
      issues.push({ severity: "error", article: article.id, message: `Slug bukan kebab-case: ${article.slug}` });
    }
  }
  // Scheduled date must be in the future at the time of scheduling; allow any
  // valid past date here (the scheduled job becomes visible automatically).
  if (article.status === "scheduled") {
    const when = article.scheduledAt ? new Date(article.scheduledAt).getTime() : Number.NaN;
    if (!Number.isFinite(when)) {
      issues.push({ severity: "error", article: article.id, message: "Tanggal jadwal terbit tidak valid." });
    }
  }
  // Scheduled articles must pass the same integrity bar as published ones.
  if (target === "public") {
    // no extra mapping
  } else {
    for (const issue of issues) {
      if (issue.severity === "error" && /tidak dikenal\/draft/.test(issue.message)) {
        issue.severity = "warning";
      }
    }
  }

  return {
    errors: issues.filter((issue) => issue.severity === "error"),
    warnings: issues.filter((issue) => issue.severity === "warning"),
  };
}

/* -------------------------------------------------------------------------- */
/* Writing                                                                    */
/* -------------------------------------------------------------------------- */

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => (typeof item === "string" ? item : String(item ?? "")));
}

/** Defensive normalization so malformed client payloads cannot crash readers. */
export function normalizeArticleInput(input: KnowledgeArticle): KnowledgeArticle {
  const status: ArticleStatus =
    input.status === "published" || input.status === "scheduled" || input.status === "draft"
      ? input.status
      : "draft";
  const categoryIds = new Set(knowledgeCategories.map((category) => category.id));
  const category = categoryIds.has(input.category as KnowledgeCategoryId)
    ? input.category
    : knowledgeCategories[0].id;
  const difficulty =
    input.difficulty === "Beginner" || input.difficulty === "Intermediate" || input.difficulty === "Advanced"
      ? input.difficulty
      : "Beginner";
  const contentType =
    input.contentType === "Engineering File" ||
    input.contentType === "Field Guide" ||
    input.contentType === "History File" ||
    input.contentType === "Culture Note"
      ? input.contentType
      : "Engineering File";
  const hero =
    input.hero && typeof input.hero === "object" && (input.hero.kind === "photo" || input.hero.kind === "diagram" || input.hero.kind === "media")
      ? input.hero
      : undefined;
  return {
    ...input,
    id: String(input.id ?? "").trim(),
    slug: String(input.slug ?? "").trim().toLowerCase(),
    title: String(input.title ?? ""),
    subtitle: String(input.subtitle ?? ""),
    excerpt: String(input.excerpt ?? ""),
    category,
    subcategory: String(input.subcategory ?? ""),
    tags: normalizeStringArray(input.tags),
    searchTerms: normalizeStringArray(input.searchTerms),
    difficulty,
    contentType,
    status,
    order: Number.isFinite(Number(input.order)) ? Number(input.order) : 999,
    featured: Boolean(input.featured),
    author: input.author?.trim() || undefined,
    publishedAt: input.publishedAt?.trim() || undefined,
    updatedAt: input.updatedAt?.trim() || undefined,
    scheduledAt: input.scheduledAt?.trim() || undefined,
    hero,
    intro: normalizeStringArray(input.intro),
    sections: Array.isArray(input.sections)
      ? input.sections.map((section) => ({
          id: String(section.id ?? "").trim(),
          kicker: String(section.kicker ?? ""),
          heading: String(section.heading ?? ""),
          content: Array.isArray(section.content) ? section.content : [],
        }))
      : [],
    relatedArticles: normalizeStringArray(input.relatedArticles),
    relatedVehicles: Array.isArray(input.relatedVehicles)
      ? input.relatedVehicles.map((entry) => ({
          slug: String(entry.slug ?? "").trim(),
          reason: String(entry.reason ?? ""),
        }))
      : [],
    references: Array.isArray(input.references)
      ? input.references.map((reference) => ({
          ...reference,
          id: String(reference.id ?? "").trim(),
          title: String(reference.title ?? ""),
          url: String(reference.url ?? "").trim(),
        }))
      : [],
  };
}

export interface SaveArticleResult {
  ok: boolean;
  error?: string;
  validation?: ArticleValidationResult;
  article?: KnowledgeArticle;
  updatedAt?: string;
}

export async function saveAdminArticle(
  rawArticle: KnowledgeArticle,
  mode: AdminSaveMode,
): Promise<SaveArticleResult> {
  const article = normalizeArticleInput(rawArticle);
  if (!/^UTH-\d{3,}$/.test(article.id)) {
    return { ok: false, error: "Format ID artikel harus UTH-000 (tiga digit)." };
  }
  const now = new Date().toISOString();
  const today = todayIsoDate();

  // New CMS ids must not reuse an existing CMS doc id or baseline id mismatch.
  const existingDoc = await getDocument<KnowledgeArticle>(DOCUMENT_KINDS.article, article.id);
  if (!existingDoc && isBaselineArticleId(article.id)) {
    // baseline without override is fine: this creates the override
  }

  const next: KnowledgeArticle = { ...article };

  if (mode === "draft") {
    next.status = "draft";
    next.updatedAt = now;
    delete next.scheduledAt;
  } else if (mode === "publish") {
    next.status = "published";
    next.publishedAt =
      isValidIsoDate(next.publishedAt) ? next.publishedAt : today;
    next.updatedAt = today;
    delete next.scheduledAt;
  } else if (mode === "schedule") {
    next.status = "scheduled";
    next.updatedAt = now;
    if (!next.scheduledAt) {
      return { ok: false, error: "Isi tanggal & jam terbit untuk artikel terjadwal." };
    }
  } else {
    // keep status; ensure timestamps
    if (next.status === "published") {
      next.publishedAt = isValidIsoDate(next.publishedAt) ? next.publishedAt : today;
      next.updatedAt = today;
    } else if (next.status === "scheduled") {
      next.updatedAt = now;
      if (!next.scheduledAt) {
        return { ok: false, error: "Artikel berstatus terjadwal membutuhkan tanggal & jam terbit." };
      }
    } else {
      next.status = "draft";
      next.updatedAt = now;
    }
  }

  const validation = await validateAdminArticle(next, next.status === "draft" ? "draft" : "public");
  if (validation.errors.length > 0 && next.status !== "draft") {
    return {
      ok: false,
      error: "Artikel belum lolos validasi. Perbaiki kesalahan yang ditandai sebelum menerbitkan.",
      validation,
      article: next,
    };
  }
  if (mode === "schedule") {
    const when = new Date(next.scheduledAt as string).getTime();
    if (!Number.isFinite(when)) {
      return { ok: false, error: "Tanggal & jam jadwal terbit tidak valid.", validation };
    }
  }

  await putDocument<KnowledgeArticle>({
    kind: DOCUMENT_KINDS.article,
    id: next.id,
    slug: next.slug,
    status: next.status,
    scheduledAt: next.scheduledAt ?? null,
    updatedAt: now,
    data: next,
  });
  return { ok: true, article: next, validation, updatedAt: now };
}

export async function deleteOrRevertAdminArticle(
  id: string,
): Promise<{ ok: boolean; mode: "reverted" | "deleted" | "noop"; error?: string }> {
  const doc = await getDocument<KnowledgeArticle>(DOCUMENT_KINDS.article, id);
  if (!doc) return { ok: false, mode: "noop", error: "Dokumen tidak ditemukan." };
  if (isBaselineArticleId(id)) {
    await deleteDocument(DOCUMENT_KINDS.article, id);
    return { ok: true, mode: "reverted" };
  }
  await deleteDocument(DOCUMENT_KINDS.article, id);
  return { ok: true, mode: "deleted" };
}

/** Creates and stores a fresh blank draft with the next free archive id. */
export async function createAdminArticleDraft(): Promise<KnowledgeArticle> {
  const docs = await listDocuments<KnowledgeArticle>(DOCUMENT_KINDS.article);
  const ids = [...baselineKnowledgeArticles.map((a) => a.id), ...docs.map((doc) => doc.id)];
  const maxNum = ids.reduce((max, id) => {
    const match = /^UTH-(\d+)$/.exec(id);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  const nextNumber = maxNum + 1;
  const id = `UTH-${String(nextNumber).padStart(3, "0")}`;
  const takenSlugs = new Set<string>([
    ...baselineKnowledgeArticles.map((a) => a.slug),
    ...docs.map((doc) => doc.slug ?? doc.data?.slug ?? ""),
  ]);
  let slug = `berkas-baru-${nextNumber}`;
  let suffix = 2;
  while (takenSlugs.has(slug)) {
    slug = `berkas-baru-${nextNumber}-${suffix++}`;
  }
  const maxOrder = Math.max(0, ...baselineKnowledgeArticles.map((a) => a.order));
  const now = new Date().toISOString();
  const draft: KnowledgeArticle = {
    id,
    slug,
    title: "Berkas Baru",
    subtitle: "",
    excerpt: "",
    category: knowledgeCategories[0].id,
    subcategory: "",
    tags: [],
    searchTerms: [],
    difficulty: "Beginner",
    contentType: "Engineering File",
    status: "draft",
    order: maxOrder + 1,
    author: "",
    publishedAt: todayIsoDate(),
    updatedAt: now,
    intro: [""],
    sections: [
      {
        id: "bagian-1",
        kicker: "BAGIAN 01 / Bagian Pertama",
        heading: "Judul Bagian Pertama",
        content: [{ type: "paragraph", text: "" }],
      },
    ],
    relatedArticles: [],
    relatedVehicles: [],
    references: [],
  };
  await putDocument<KnowledgeArticle>({
    kind: DOCUMENT_KINDS.article,
    id: draft.id,
    slug: draft.slug,
    status: "draft",
    scheduledAt: null,
    updatedAt: now,
    data: draft,
  });
  return draft;
}

export async function duplicateAdminArticle(sourceId: string): Promise<KnowledgeArticle | null> {
  const source = await getAdminArticleForPreview(sourceId);
  if (!source) return null;
  const fresh = await createAdminArticleDraft();
  const copy: KnowledgeArticle = {
    ...structuredClone(source),
    id: fresh.id,
    slug: fresh.slug,
    title: `${source.title} (salinan)`,
    status: "draft",
    featured: false,
    order: fresh.order,
    publishedAt: todayIsoDate(),
    updatedAt: new Date().toISOString(),
    scheduledAt: undefined,
  };
  delete copy.scheduledAt;
  const now = new Date().toISOString();
  await putDocument<KnowledgeArticle>({
    kind: DOCUMENT_KINDS.article,
    id: copy.id,
    slug: copy.slug,
    status: "draft",
    scheduledAt: null,
    updatedAt: now,
    data: copy,
  });
  return copy;
}

/* -------------------------------------------------------------------------- */
/* Media snapshot helpers (used by editor server action)                      */
/* -------------------------------------------------------------------------- */

export async function mediaSnapshot(mediaId: string): Promise<{
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit?: string;
} | null> {
  const asset = await getMediaAsset(mediaId);
  if (!asset) return null;
  return {
    id: asset.id,
    src: `/media/${asset.key}`,
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
    caption: asset.caption,
    credit: asset.credit,
  };
}

/* -------------------------------------------------------------------------- */
/* Category overrides                                                         */
/* -------------------------------------------------------------------------- */

export interface AdminCategoryRecord {
  category: KnowledgeCategory;
  overridden: boolean;
}

type CategoryOverride = Partial<Pick<KnowledgeCategory, "name" | "label" | "jp" | "description" | "blurb" | "topics">>;

export async function listAdminCategories(): Promise<AdminCategoryRecord[]> {
  const docs = await listDocuments<CategoryOverride>(DOCUMENT_KINDS.category);
  const byId = new Map(docs.map((doc) => [doc.id, doc.data]));
  const { categories } = await loadKnowledgeArchive();
  return knowledgeCategories.map((base) => {
    const merged = categories.find((entry) => entry.id === base.id) ?? base;
    return { category: merged, overridden: byId.has(base.id) };
  });
}

export async function saveCategoryOverride(
  id: string,
  patch: CategoryOverride,
): Promise<{ ok: boolean; error?: string }> {
  const base = knowledgeCategories.find((category) => category.id === id);
  if (!base) return { ok: false, error: "Kategori tidak dikenal." };
  const clean: CategoryOverride = {
    name: typeof patch.name === "string" ? patch.name.trim() : base.name,
    label: typeof patch.label === "string" ? patch.label.trim() : base.label,
    jp: typeof patch.jp === "string" ? patch.jp.trim() : base.jp,
    description: typeof patch.description === "string" ? patch.description.trim() : base.description,
    blurb: typeof patch.blurb === "string" ? patch.blurb.trim() : base.blurb,
    topics: Array.isArray(patch.topics)
      ? patch.topics.map((topic) => String(topic).trim()).filter(Boolean)
      : base.topics,
  };
  if (!clean.name || !clean.label || !clean.description || !clean.blurb) {
    return { ok: false, error: "Nama, label, deskripsi, dan blurb tidak boleh kosong." };
  }
  await putDocument<CategoryOverride>({
    kind: DOCUMENT_KINDS.category,
    id: base.id,
    slug: base.slug,
    status: "override",
    scheduledAt: null,
    updatedAt: new Date().toISOString(),
    data: clean,
  });
  return { ok: true };
}

export async function resetCategoryOverride(id: string): Promise<{ ok: boolean }> {
  await deleteDocument(DOCUMENT_KINDS.category, id);
  return { ok: true };
}
