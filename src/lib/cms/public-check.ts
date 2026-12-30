import { baselineKnowledgeArticles } from "@/data/under-the-hood/baseline";
import { DOCUMENT_KINDS, listDocuments } from "./store";

function isVisibleMeta(status: string | null, scheduledAt: string | null, now: number): boolean {
  if (status === "published") return true;
  if (status === "scheduled" && scheduledAt) {
    const time = new Date(scheduledAt).getTime();
    return Number.isFinite(time) && time <= now;
  }
  return false;
}

/**
 * Lightweight metadata-only lookup used by the route guard so unknown or
 * unpublished CMS slugs answer with a deterministic 404 status. No article
 * bodies are fetched here.
 */
export async function isPublishedKnowledgeSlug(slug: string, now = Date.now()): Promise<boolean> {
  const docs = await listDocuments<unknown>(DOCUMENT_KINDS.article, { withData: false });
  const overrides = new Map(docs.map((doc) => [doc.id, doc]));
  const visibleSlugs = new Set<string>();

  for (const baseline of baselineKnowledgeArticles) {
    const override = overrides.get(baseline.id);
    if (!override) {
      if (baseline.status === "published") visibleSlugs.add(baseline.slug);
      continue;
    }
    if (override.slug && isVisibleMeta(override.status, override.scheduledAt, now)) {
      visibleSlugs.add(override.slug);
    }
    overrides.delete(baseline.id);
  }
  for (const doc of overrides.values()) {
    if (doc.slug && isVisibleMeta(doc.status, doc.scheduledAt, now)) visibleSlugs.add(doc.slug);
  }
  return visibleSlugs.has(slug);
}
