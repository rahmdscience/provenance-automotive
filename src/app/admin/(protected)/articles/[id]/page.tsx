import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DIAGRAM_IDS, diagramMeta } from "@/data/under-the-hood/diagram-meta";
import { vehicles } from "@/data/vehicles";
import { loadKnowledgeArchive } from "@/lib/cms/archive";
import { getAdminArticleRecord, listAdminCategories } from "@/lib/cms/articles";
import { listMediaAssets } from "@/lib/cms/media";
import { ArticleEditor } from "./ArticleEditor";

export const metadata: Metadata = { title: "Sunting Artikel" };
export const instant = false;

interface EditorPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminArticleEditorPage({ params }: EditorPageProps) {
  const { id } = await params;
  const record = await getAdminArticleRecord(id);
  if (!record) notFound();

  const [mediaAssets, categoryRecords, archive] = await Promise.all([
    listMediaAssets(),
    listAdminCategories(),
    loadKnowledgeArchive(),
  ]);

  const categories = categoryRecords.map((item) => item.category);
  const availableArticles = archive.articles.map((article) => ({
    slug: article.slug,
    label: `${article.id} · ${article.title}`,
  }));
  const availableVehicles = vehicles.map((vehicle) => ({
    slug: vehicle.slug,
    label: `${vehicle.manufacturer} ${vehicle.model} (${vehicle.archiveNumber})`,
  }));
  const diagrams = DIAGRAM_IDS.map((diagramId) => ({
    id: diagramId,
    title: diagramMeta[diagramId].title,
    shortTitle: diagramMeta[diagramId].shortTitle,
  }));

  return (
    <ArticleEditor
      initialArticle={record.article}
      isBaseline={record.isBaseline}
      hasOverride={record.hasOverride}
      updatedAt={record.updatedAt}
      initialErrors={record.validation.errors}
      initialWarnings={record.validation.warnings}
      mediaAssets={mediaAssets}
      categories={categories}
      availableArticles={availableArticles}
      availableVehicles={availableVehicles}
      diagrams={diagrams}
    />
  );
}
