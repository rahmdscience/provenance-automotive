import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CollectionBrowser } from "@/components/collection/CollectionBrowser";
import { categories } from "@/data/categories";
import { getArchiveStats } from "@/data/stats";
import { vehicles } from "@/data/vehicles";

export const metadata: Metadata = {
  title: "Koleksi Kendaraan",
  description:
    "Telusuri seluruh arsip kendaraan PROVENANCE: cari berdasarkan nama, filter pabrikan, negara, dekade produksi, dan kategori, lalu urutkan sesuai kebutuhan.",
  alternates: { canonical: "/collection" },
};

export default function CollectionPage() {
  const stats = getArchiveStats();

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink/15">
        <div
          aria-hidden
          className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 border-l border-ink/10 lg:block"
        />
        <div className="relative mx-auto max-w-[1600px] px-5 pb-12 pt-6 sm:px-8 lg:px-12 lg:pb-16 xl:px-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <Link href="/" className="transition-colors hover:text-ink">
              Beranda
            </Link>
            <ChevronRight size={12} strokeWidth={1.75} aria-hidden />
            <span className="text-ink">Koleksi</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink">
                <span aria-hidden className="h-2 w-2 bg-red" />
                Katalog Arsip / Collection Index
              </p>
              <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.018em] text-ink">
                Koleksi
                <br />
                Kendaraan<span className="text-red">.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-ink/80 sm:text-base">
                Setiap entri memiliki nomor arsip tetap, sumber yang dapat ditelusuri, dan lembar
                spesifikasi lengkap. Gunakan pencarian dan filter di bawah untuk menyusun daftar
                bacaan Anda sendiri.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="border border-ink/20 bg-ivory/80 p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Ringkasan Katalog · Des. 2026
                </p>
                <dl className="mt-5 grid grid-cols-3 divide-x divide-ink/15 border-t border-ink/15 pt-4">
                  {[
                    { k: "Entri", v: stats.vehicles },
                    { k: "Pabrikan", v: stats.manufacturers },
                    { k: "Negara", v: stats.countries },
                  ].map((item) => (
                    <div key={item.k} className="px-3 first:pl-0 last:pr-0">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">{item.k}</dt>
                      <dd className="mt-1.5 font-display text-[38px] font-semibold leading-none text-ink">
                        {String(item.v).padStart(2, "0")}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 flex items-center gap-2 border-t border-ink/15 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Rentang produksi {stats.productionRange.start} — {stats.productionRange.end}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CollectionBrowser vehicles={vehicles} categories={categories} />
    </>
  );
}
