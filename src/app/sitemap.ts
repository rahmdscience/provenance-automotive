import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import {
  getKnowledgeArticles,
  getKnowledgeCategorySummaries,
} from "@/lib/cms/archive";
import { isValidIsoDate } from "@/data/under-the-hood/format";
import { vehicles } from "@/data/vehicles";

function toLastModified(iso?: string): Date {
  return iso && isValidIsoDate(iso) ? new Date(`${iso}T00:00:00Z`) : new Date();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const articles = await getKnowledgeArticles();
  const latestKnowledgeDate = articles
    .map((article) => article.updatedAt ?? article.publishedAt ?? "")
    .filter(Boolean)
    .sort()
    .at(-1);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/collection`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/categories`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${siteUrl}/under-the-hood`,
      lastModified: toLastModified(latestKnowledgeDate),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/under-the-hood/category`,
      lastModified: toLastModified(latestKnowledgeDate),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${siteUrl}/credits`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const vehicleRoutes: MetadataRoute.Sitemap = vehicles.map((vehicle) => ({
    url: `${siteUrl}/vehicles/${vehicle.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const knowledgeRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/under-the-hood/${article.slug}`,
    lastModified: toLastModified(article.updatedAt ?? article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = (await getKnowledgeCategorySummaries()).map(
    ({ category, articles: categoryArticles }) => {
      const latest = categoryArticles
        .map((article) => article.updatedAt ?? article.publishedAt ?? "")
        .filter(Boolean)
        .sort()
        .at(-1);
      return {
        url: `${siteUrl}/under-the-hood/category/${category.slug}`,
        lastModified: toLastModified(latest ?? latestKnowledgeDate),
        changeFrequency: "monthly",
        priority: 0.6,
      };
    },
  );

  return [...staticRoutes, ...vehicleRoutes, ...knowledgeRoutes, ...categoryRoutes];
}
