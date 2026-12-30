import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CopyPlus, Plus } from "lucide-react";
import { formatArticleDate } from "@/data/under-the-hood/format";
import { listAdminArticleSummaries } from "@/lib/cms/articles";
import { duplicateArticleAction } from "../actions";
import { NewArticleButton } from "./NewArticleButton";

export const metadata: Metadata = { title: "Artikel" };
export const instant = false;

interface ArticlesListPageProps {
  searchParams: Promise<{ status?: string; q?: string; notice?: string }>;
}

const statusLabels: Record<string, string> = {
  published: "Terbit",
  scheduled: "Terjadwal",
  draft: "Draf",
};

const statusStyles: Record<string, string> = {
  published: "border-ink bg-ink text-ivory",
  scheduled: "border-red bg-red/10 text-red",
  draft: "border-ink/30 bg-paper text-muted",
};

const noticeMessages: Record<string, string> = {
  reverted: "Suntingan CMS dihapus. Artikel kembali ke versi arsip dasar.",
  deleted: "Artikel CMS dihapus dari meja editorial.",
  noop: "Tidak ada perubahan yang dapat dilakukan.",
};

export default async function AdminArticlesPage({ searchParams }: ArticlesListPageProps) {
  const params = await searchParams;
  const statusFilter =
    params.status === "draft" || params.status === "scheduled" || params.status === "published"
      ? params.status
      : "all";
  const query = (params.q ?? "").trim().toLowerCase();

  const all = await listAdminArticleSummaries();
  const records = all.filter((item) => {
    if (statusFilter !== "all" && item.article.status !== statusFilter) return false;
    if (!query) return true;
    const haystack = `${item.article.id} ${item.article.slug} ${item.article.title} ${item.article.category}`.toLowerCase();
    return haystack.includes(query);
  });

  const counts = {
    all: all.length,
    published: all.filter((item) => item.article.status === "published").length,
    scheduled: all.filter((item) => item.article.status === "scheduled").length,
    draft: all.filter((item) => item.article.status === "draft").length,
  };

  const tabs: Array<{ key: string; label: string; count: number }> = [
    { key: "all", label: "Semua", count: counts.all },
    { key: "published", label: "Terbit", count: counts.published },
    { key: "scheduled", label: "Terjadwal", count: counts.scheduled },
    { key: "draft", label: "Draf", count: counts.draft },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-red">Berkas / Articles</p>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,5vw,3.4rem)] font-bold uppercase leading-[0.92] text-ink">
            Daftar Artikel<span className="text-red">.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-ink/70">
            Sepuluh berkas arsip dasar dapat disunting (suntingan disimpan sebagai lapisan CMS) atau
            dikembalikan ke versi aslinya. Artikel baru mendapat kode UTH berikutnya.
          </p>
        </div>
        <NewArticleButton />
      </div>

      {params.notice && noticeMessages[params.notice] && (
        <p className="border border-ink/25 bg-ivory px-4 py-3 text-[13px] text-ink">
          {noticeMessages[params.notice]}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const active = statusFilter === tab.key;
            const href =
              tab.key === "all"
                ? `/admin/articles${query ? `?q=${encodeURIComponent(query)}` : ""}`
                : `/admin/articles?status=${tab.key}${query ? `&q=${encodeURIComponent(query)}` : ""}`;
            return (
              <Link
                key={tab.key}
                href={href}
                className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-ink bg-ink text-ivory"
                    : "border-ink/25 text-ink/70 hover:border-ink hover:text-ink"
                }`}
              >
                {tab.label} ({tab.count})
              </Link>
            );
          })}
        </div>

        <form method="get" className="flex items-center gap-2" role="search">
          {statusFilter !== "all" && <input type="hidden" name="status" value={statusFilter} />}
          <label htmlFor="article-search" className="sr-only">
            Cari artikel
          </label>
          <input
            id="article-search"
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Cari judul, slug, ID…"
            className="admin-input w-56 sm:w-64"
          />
          <button type="submit" className="admin-btn">
            Cari
          </button>
        </form>
      </div>

      {records.length === 0 ? (
        <div className="admin-card px-5 py-10 text-center">
          <p className="font-display text-[1.6rem] font-semibold uppercase text-ink">
            Tidak ada artikel yang cocok
          </p>
          <p className="mt-2 text-[13px] text-muted">Ubah filter status atau kata kunci pencarian.</p>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {records.map((item) => {
            const { article } = item;
            return (
              <li
                key={article.id}
                className="admin-card grid grid-cols-1 gap-4 px-4 py-4 sm:px-5 lg:grid-cols-[1fr_auto] lg:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-red">
                      {article.id}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                        statusStyles[article.status] ?? ""
                      }`}
                    >
                      {statusLabels[article.status] ?? article.status}
                    </span>
                    {item.isBaseline && !item.hasOverride && (
                      <span className="admin-chip">arsip dasar</span>
                    )}
                    {item.isBaseline && item.hasOverride && (
                      <span className="admin-chip">suntingan CMS</span>
                    )}
                    {!item.isBaseline && <span className="admin-chip">artikel CMS</span>}
                    {article.featured && <span className="admin-chip">unggulan</span>}
                    {item.errorCount > 0 && (
                      <span className="border border-red/40 bg-red/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-red">
                        {item.errorCount} kesalahan
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/admin/articles/${article.id}`}
                    className="mt-1.5 block truncate font-display text-[clamp(1.25rem,2.4vw,1.7rem)] font-semibold uppercase leading-tight text-ink transition-colors hover:text-red"
                  >
                    {article.title || "(tanpa judul)"}
                  </Link>
                  <p className="mt-1 truncate font-mono text-[10px] tracking-[0.06em] text-muted">
                    /under-the-hood/{article.slug} · {article.category} · urutan {article.order}
                    {article.status === "scheduled" && article.scheduledAt
                      ? ` · jadwal ${article.scheduledAt}`
                      : ""}
                  </p>
                  <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Diperbarui {formatArticleDate(item.updatedAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  <Link href={`/admin/articles/${article.id}`} className="admin-btn admin-btn-primary">
                    Sunting
                    <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden />
                  </Link>
                  <Link
                    href={`/admin/articles/${article.id}/preview`}
                    target="_blank"
                    className="admin-btn"
                  >
                    Pratinjau
                  </Link>
                  <form action={duplicateArticleAction.bind(null, article.id)}>
                    <button type="submit" className="admin-btn" title="Duplikat sebagai draf baru">
                      <CopyPlus size={12} strokeWidth={1.75} aria-hidden />
                      Duplikat
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="flex items-center gap-2 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <Plus size={12} strokeWidth={1.75} aria-hidden />
        Artikel baru selalu dimulai sebagai draf dengan ID berikutnya yang belum terpakai.
      </p>
    </div>
  );
}
