import type { Metadata } from "next";
import { RotateCcw, Save } from "lucide-react";
import { listAdminCategories } from "@/lib/cms/articles";
import { resetCategoryFormAction, saveCategoryFormAction } from "../actions";

export const metadata: Metadata = { title: "Kategori" };
export const instant = false;

interface CategoriesPageProps {
  searchParams: Promise<{ notice?: string; id?: string }>;
}

const notices: Record<string, string> = {
  saved: "Perubahan kategori tersimpan dan langsung dipakai di arsip publik.",
  reset: "Suntingan kategori dihapus; kategori kembali ke definisi arsip dasar.",
  error: "Gagal menyimpan kategori. Periksa kolom wajib (nama, label, deskripsi, blurb).",
};

export default async function AdminCategoriesPage({ searchParams }: CategoriesPageProps) {
  const params = await searchParams;
  const records = await listAdminCategories();

  return (
    <div className="space-y-6">
      <div className="border-b border-ink/20 pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-red">Kategori / Categories</p>
        <h1 className="mt-2 font-display text-[clamp(2.1rem,5vw,3.4rem)] font-bold uppercase leading-[0.92] text-ink">
          Pengaturan Kategori<span className="text-red">.</span>
        </h1>
        <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-ink/70">
          Tujuh ruang pengetahuan memiliki <strong>id, slug, kode, indeks, dan glyph tetap</strong> agar
          tautan arsip tidak pernah berubah. Yang dapat disunting di sini adalah nama tampilan, label,
          teks Jepang, deskripsi, blurb, dan daftar topik. Perubahan berlaku untuk halaman kategori,
          kartu artikel, metadata, dan navigasi arsip.
        </p>
      </div>

      {params.notice && notices[params.notice] && (
        <p
          role="status"
          className={`border px-4 py-3 text-[13px] leading-relaxed ${
            params.notice === "error"
              ? "border-red/40 bg-red/10 text-red"
              : "border-ink/25 bg-ivory text-ink"
          }`}
        >
          {notices[params.notice]}
          {params.id ? ` (${params.id})` : ""}
        </p>
      )}

      <div className="space-y-4">
        {records.map(({ category, overridden }) => (
          <section key={category.id} className="admin-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 bg-paper/70 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-red">
                  {category.index} / {category.code}
                </span>
                <span className="font-display text-[1.15rem] font-semibold uppercase leading-none text-ink">
                  {category.label}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                  id: {category.id} · slug: {category.slug}
                </span>
                {overridden ? (
                  <span className="border border-red/40 bg-red/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-red">
                    disunting
                  </span>
                ) : (
                  <span className="admin-chip">arsip dasar</span>
                )}
              </div>
              {overridden && (
                <form action={resetCategoryFormAction.bind(null, category.id)}>
                  <button type="submit" className="admin-btn">
                    <RotateCcw size={12} aria-hidden />
                    Kembalikan ke dasar
                  </button>
                </form>
              )}
            </div>

            <form
              action={saveCategoryFormAction.bind(null, category.id)}
              className="grid grid-cols-1 gap-4 px-4 py-4 sm:px-5 lg:grid-cols-2"
            >
              <label className="block">
                <span className="admin-label">Nama kategori (English display name)</span>
                <input name="name" defaultValue={category.name} required className="admin-input" />
              </label>
              <label className="block">
                <span className="admin-label">Label kategori (Indonesia)</span>
                <input name="label" defaultValue={category.label} required className="admin-input" />
              </label>
              <label className="block">
                <span className="admin-label">Teks Jepang</span>
                <input name="jp" defaultValue={category.jp} className="admin-input font-jp" />
              </label>
              <label className="block">
                <span className="admin-label">Topik (pisahkan dengan koma)</span>
                <input name="topics" defaultValue={category.topics.join(", ")} className="admin-input" />
              </label>
              <label className="block lg:col-span-2">
                <span className="admin-label">Deskripsi</span>
                <textarea name="description" defaultValue={category.description} rows={3} required className="admin-input" />
              </label>
              <label className="block lg:col-span-2">
                <span className="admin-label">Blurb</span>
                <textarea name="blurb" defaultValue={category.blurb} rows={2} required className="admin-input" />
              </label>
              <div className="flex items-center justify-between gap-3 lg:col-span-2">
                <p className="text-[11.5px] leading-snug text-muted">
                  Kode klasifikasi {category.code} dan anchor {category.slug} tidak berubah.
                </p>
                <button type="submit" className="admin-btn admin-btn-primary">
                  <Save size={13} aria-hidden />
                  Simpan kategori
                </button>
              </div>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
