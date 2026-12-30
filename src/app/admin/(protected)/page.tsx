import Link from "next/link";
import { ArrowUpRight, CalendarClock, FileText, ImageIcon } from "lucide-react";
import { formatArticleDate } from "@/data/under-the-hood/format";
import { listAdminArticleSummaries } from "@/lib/cms/articles";
import { listMediaAssets } from "@/lib/cms/media";
import { NewArticleButton } from "./articles/NewArticleButton";

export const instant = false;

function formatDateTime(iso?: string): string {
  if (!iso) return "Not available";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

const statusLabel: Record<string, string> = {
  draft: "Draf",
  scheduled: "Terjadwal",
  published: "Terbit",
};

export default async function AdminDashboardPage() {
  const [records, media] = await Promise.all([listAdminArticleSummaries(), listMediaAssets()]);
  const counts = {
    published: records.filter((item) => item.article.status === "published").length,
    scheduled: records.filter((item) => item.article.status === "scheduled").length,
    draft: records.filter((item) => item.article.status === "draft").length,
  };
  const withErrors = records.filter((item) => item.errorCount > 0);
  const upcoming = records
    .filter((item) => item.article.status === "scheduled")
    .sort((a, b) => (a.article.scheduledAt ?? "").localeCompare(b.article.scheduledAt ?? ""))
    .slice(0, 5);
  const recent = [...records]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/20 pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-red">
            Ringkasan / Dashboard
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold uppercase leading-[0.92] text-ink">
            Meja Editorial<span className="text-red">.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink/75">
            Kelola berkas UNDER THE HOOD: suntingan arsip dasar, artikel baru, jadwal terbit, dan
            media editorial. Perubahan yang diterbitkan langsung tampil di arsip publik tanpa build
            ulang.
          </p>
        </div>
        <NewArticleButton />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <SummaryCard label="Terbit" value={counts.published} note="tampil di arsip publik" href="/admin/articles?status=published" />
        <SummaryCard label="Terjadwal" value={counts.scheduled} note="terbit otomatis saat waktunya tiba" href="/admin/articles?status=scheduled" />
        <SummaryCard label="Draf" value={counts.draft} note="belum dapat dibaca publik" href="/admin/articles?status=draft" />
        <SummaryCard label="Media" value={media.length} note="berkas di perpustakaan" href="/admin/media" />
      </div>

      {withErrors.length > 0 && (
        <div className="border border-red/40 bg-red/8 px-4 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-red">
            {withErrors.length} berkas dengan temuan validasi
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink/80">
            {withErrors.map((item) => (
              <li key={item.article.id}>
                <Link
                  href={`/admin/articles/${item.article.id}`}
                  className="underline decoration-red/50 underline-offset-2 hover:text-red"
                >
                  {item.article.id} {item.article.title || "(tanpa judul)"} · {item.errorCount} kesalahan
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="admin-card">
          <div className="flex items-center justify-between gap-3 border-b border-ink/20 bg-ink px-4 py-2.5 text-ivory">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <CalendarClock size={13} strokeWidth={1.75} aria-hidden />
              Jadwal Terbit Berikutnya
            </p>
            <Link href="/admin/articles?status=scheduled" className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ivory/70 hover:text-ivory">
              Semua
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="px-4 py-6 text-[13px] text-muted">
              Belum ada artikel terjadwal. Atur jadwal dari editor artikel atau tombol
              &ldquo;Jadwalkan&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-ink/12">
              {upcoming.map((item) => (
                <li key={item.article.id}>
                  <Link
                    href={`/admin/articles/${item.article.id}`}
                    className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-paper/60"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-display text-[1.05rem] font-semibold uppercase leading-tight text-ink">
                        {item.article.title || "(tanpa judul)"}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        {item.article.id} · {item.article.slug}
                      </span>
                    </span>
                    <span className="shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-red">
                      {formatDateTime(item.article.scheduledAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="admin-card">
          <div className="flex items-center justify-between gap-3 border-b border-ink/20 bg-ink px-4 py-2.5 text-ivory">
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <FileText size={13} strokeWidth={1.75} aria-hidden />
              Terakhir Diperbarui
            </p>
            <Link href="/admin/articles" className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ivory/70 hover:text-ivory">
              Semua
            </Link>
          </div>
          <ul className="divide-y divide-ink/12">
            {recent.map((item) => (
              <li key={item.article.id}>
                <Link
                  href={`/admin/articles/${item.article.id}`}
                  className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-paper/60"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-display text-[1.05rem] font-semibold uppercase leading-tight text-ink">
                      {item.article.title || "(tanpa judul)"}
                    </span>
                    <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      {item.article.id} · {statusLabel[item.article.status] ?? item.article.status}
                      {item.isBaseline && !item.hasOverride ? " · arsip dasar" : " · suntingan CMS"}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-muted">
                    {formatArticleDate(item.updatedAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="admin-card flex flex-wrap items-center justify-between gap-4 px-5 py-5">
        <div className="flex items-start gap-3">
          <ImageIcon size={18} strokeWidth={1.75} aria-hidden className="mt-0.5 text-red" />
          <div>
            <p className="font-display text-[1.2rem] font-semibold uppercase leading-none text-ink">
              Perpustakaan Media
            </p>
            <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-ink/70">
              Unggah gambar untuk hero dan blok gambar artikel. SVG ditolak; berkas yang masih
              dipakai artikel tidak dapat dihapus.
            </p>
          </div>
        </div>
        <Link href="/admin/media" className="admin-btn">
          Buka perpustakaan
          <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
        </Link>
      </section>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  note,
  href,
}: {
  label: string;
  value: number;
  note: string;
  href: string;
}) {
  return (
    <Link href={href} className="admin-card group block px-4 py-4 transition-colors hover:border-ink/50">
      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">{label}</p>
      <p className="mt-2 font-display text-[42px] font-semibold leading-none text-ink transition-colors group-hover:text-red">
        {String(value).padStart(2, "0")}
      </p>
      <p className="mt-2 text-[12px] leading-snug text-ink/65">{note}</p>
    </Link>
  );
}
