"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { KnowledgeArticle } from "@/data/under-the-hood/types";
import { logoutAdmin, requireAdminAction } from "@/lib/cms/auth";
import {
  createAdminArticleDraft,
  deleteOrRevertAdminArticle,
  duplicateAdminArticle,
  resetCategoryOverride,
  saveAdminArticle,
  saveCategoryOverride,
  type AdminSaveMode,
  type SaveArticleResult,
} from "@/lib/cms/articles";

function revalidateReader() {
  revalidatePath("/admin", "layout");
  revalidatePath("/under-the-hood");
  revalidatePath("/under-the-hood/category");
}

export async function saveArticleAction(
  article: KnowledgeArticle,
  mode: AdminSaveMode,
): Promise<SaveArticleResult> {
  try {
    await requireAdminAction();
    const result = await saveAdminArticle(article, mode);
    if (result.ok) revalidateReader();
    return result;
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Gagal menyimpan artikel.",
    };
  }
}

export async function createArticleAction(): Promise<void> {
  await requireAdminAction();
  const draft = await createAdminArticleDraft();
  revalidateReader();
  redirect(`/admin/articles/${draft.id}`);
}

export async function duplicateArticleAction(sourceId: string): Promise<void> {
  await requireAdminAction();
  const copy = await duplicateAdminArticle(sourceId);
  revalidateReader();
  redirect(copy ? `/admin/articles/${copy.id}` : "/admin/articles");
}

export async function deleteArticleFormAction(id: string): Promise<void> {
  await requireAdminAction();
  const result = await deleteOrRevertAdminArticle(id);
  revalidateReader();
  redirect(`/admin/articles?notice=${result.mode}`);
}

export async function logoutAction(): Promise<void> {
  await logoutAdmin();
  redirect("/admin/login");
}

export async function saveCategoryFormAction(id: string, formData: FormData): Promise<void> {
  await requireAdminAction();
  const topicsRaw = String(formData.get("topics") ?? "");
  const result = await saveCategoryOverride(id, {
    name: String(formData.get("name") ?? ""),
    label: String(formData.get("label") ?? ""),
    jp: String(formData.get("jp") ?? ""),
    description: String(formData.get("description") ?? ""),
    blurb: String(formData.get("blurb") ?? ""),
    topics: topicsRaw
      .split(/[,\n]/)
      .map((topic) => topic.trim())
      .filter(Boolean),
  });
  revalidateReader();
  redirect(
    `/admin/categories?notice=${result.ok ? "saved" : "error"}&id=${encodeURIComponent(id)}`,
  );
}

export async function resetCategoryFormAction(id: string): Promise<void> {
  await requireAdminAction();
  await resetCategoryOverride(id);
  revalidateReader();
  redirect("/admin/categories?notice=reset");
}
