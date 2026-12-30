import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CategoryIndex } from "@/components/knowledge/CategoryIndex";
import { KnowledgeBreadcrumbs } from "@/components/knowledge/KnowledgeBreadcrumbs";
import { getKnowledgeStats } from "@/lib/cms/archive";

export const instant = false;

export const metadata: Metadata = {
  title: "Kategori Under the Hood — Indeks Kategori",
  description:
    "Indeks tujuh kategori ruang pengetahuan UNDER THE HOOD PROVENANCE, lengkap dengan jumlah berkas yang sudah diterbitkan di tiap kategori.",
  alternates: { canonical: "/under-the-hood/category" },
};

export default async function UnderTheHoodCategoryDirectoryPage() {
  const stats = await getKnowledgeStats();

  return (
    <section className="border-b border-ink/15">
      <div className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14 xl:px-16">
        <KnowledgeBreadcrumbs
          items={[
            { label: "Beranda", href: "/" },
            { label: "Under the Hood", href: "/under-the-hood" },
            { label: "Kategori" },
          ]}
        />

        <div className="mt-10 flex flex-col gap-6 border-b border-ink/20 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink">
              <span aria-hidden className="inline-block h-2 w-2 bg-red" />
              Indeks Kategori / Category Index
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,7vw,6rem)] font-bold uppercase leading-[0.88] tracking-[-0.016em] text-ink">
              Kategori
              <br />
              Under the Hood<span className="text-red">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-ink/80">
              Tujuh ruang pengetahuan dengan kode klasifikasi tetap. Pilih kategori untuk melihat
              berkas yang sudah diterbitkan di dalamnya, atau kembali ke indeks utama untuk menelusuri
              seluruh arsip.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/under-the-hood" className="btn-square group">
              <ArrowLeft
                size={15}
                strokeWidth={1.75}
                aria-hidden
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Kembali ke indeks
            </Link>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {stats.activeCategories}/{stats.categories} kategori berisi
            </p>
          </div>
        </div>

        <CategoryIndex />
      </div>
    </section>
  );
}
