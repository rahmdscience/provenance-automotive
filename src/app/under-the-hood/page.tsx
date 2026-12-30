import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleCard } from "@/components/knowledge/ArticleCard";
import { CategoryIndex } from "@/components/knowledge/CategoryIndex";
import { EditorialNote } from "@/components/knowledge/EditorialNote";
import { FeaturedArticle } from "@/components/knowledge/FeaturedArticle";
import { JsonLd } from "@/components/knowledge/JsonLd";
import { KnowledgeBrowser } from "@/components/knowledge/KnowledgeBrowser";
import { KnowledgeMasthead } from "@/components/knowledge/KnowledgeMasthead";
import { VehicleKnowledgeLinks } from "@/components/knowledge/VehicleKnowledgeLinks";
import { siteUrl } from "@/data/site";
import { resolveArticleHero, toKnowledgeCard } from "@/data/under-the-hood";
import {
  getFeaturedKnowledgeArticle,
  getKnowledgeArticles,
  getKnowledgeCategorySummaries,
  getKnowledgeSearchItems,
  getKnowledgeStats,
  getLatestKnowledgeArticles,
} from "@/lib/cms/archive";

// Archive content is loaded from the CMS at request time so publishing and
// scheduled releases appear without a rebuild.
export const instant = false;

const title = "Under the Hood — Arsip Pengetahuan Otomotif";
const description =
  "UNDER THE HOOD adalah ruang pengetahuan PROVENANCE: penjelasan rekayasa, aerodinamika, sejarah, dan budaya otomotif langkah demi langkah — lengkap dengan rujukan yang bisa ditelusuri dan diagram edukasi yang jujur.";

export async function generateMetadata(): Promise<Metadata> {
  const featured = await getFeaturedKnowledgeArticle();
  const hero = featured ? resolveArticleHero(featured) : null;
  const images =
    hero?.kind === "photo"
      ? [
          {
            url: hero.photo.src,
            width: 1920,
            height: Math.round(1920 / hero.photo.aspect),
            alt: hero.alt,
          },
        ]
      : hero?.kind === "media"
        ? [
            {
              url: hero.src,
              width: hero.width,
              height: hero.height,
              alt: hero.alt,
            },
          ]
        : undefined;

  return {
    title,
    description,
    alternates: { canonical: "/under-the-hood" },
    openGraph: {
      type: "website",
      title,
      description,
      url: "/under-the-hood",
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images: images?.map((image) => image.url),
    },
  };
}

export default async function UnderTheHoodPage() {
  const stats = await getKnowledgeStats();
  const featured = await getFeaturedKnowledgeArticle();
  const latest = await getLatestKnowledgeArticles(4, featured?.slug);
  const summaries = await getKnowledgeCategorySummaries();
  const searchItems = await getKnowledgeSearchItems();
  const allArticles = await getKnowledgeArticles();
  const browserCategories = summaries.map(({ category }) => ({
    slug: category.slug,
    id: category.id,
    code: category.code,
    name: category.name,
    label: category.label,
  }));

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${siteUrl}/under-the-hood`,
    inLanguage: "id",
    isPartOf: { "@type": "WebSite", name: "PROVENANCE", url: siteUrl },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: searchItems.length,
      itemListElement: allArticles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/under-the-hood/${article.slug}`,
        name: article.title,
      })),
    },
  };

  return (
    <>
      <JsonLd data={collectionLd} />

      <KnowledgeMasthead />

      {featured && (
        <FeaturedArticle article={featured} categories={summaries.map((entry) => entry.category)} />
      )}

      {/* Category directory */}
      <section id="kategori" className="scroll-mt-[100px] border-b border-ink/15 bg-ivory">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
          <Reveal>
            <SectionHeading
              index="02"
              kicker="Indeks Kategori / Category Index"
              title="Tujuh Ruang Pengetahuan"
              description="Arsip pengetahuan dibagi menjadi tujuh kategori dengan kode klasifikasi tetap. Setiap kategori menampilkan jumlah berkas yang benar-benar sudah diterbitkan — bukan angka hiasan."
              aside={
                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                  {stats.activeCategories} dari {stats.categories} kategori berisi berkas ·{" "}
                  {String(stats.diagrams).padStart(2, "0")} diagram edukasi
                </p>
              }
            />
          </Reveal>
          <CategoryIndex />
        </div>
      </section>

      {/* Latest / recently added */}
      <section id="terbaru" className="scroll-mt-[100px] border-b border-ink/15">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
          <Reveal>
            <SectionHeading
              index="03"
              kicker="Baru Ditambahkan / Recently Added"
              title="Berkas Terbaru"
              description="Empat berkas yang paling baru diterbitkan, di luar berkas unggulan. Urutannya mengikuti tanggal terbit yang tercatat di arsip."
              aside={
                <Link
                  href="#arsip"
                  className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
                >
                  Telusuri seluruh {String(searchItems.length).padStart(2, "0")} berkas
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {latest.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.06}>
                <ArticleCard
                  card={toKnowledgeCard(article, summaries.map((entry) => entry.category))}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable archive */}
      <section id="arsip" className="scroll-mt-[100px] border-b border-ink/15">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
          <Reveal>
            <SectionHeading
              index="04"
              kicker="Telusuri Arsip / Browse the Archive"
              title="Cari Berkas Pengetahuan"
              description="Cari berdasarkan judul, istilah teknis, kategori, subkategori, atau tag; saring berdasarkan kategori, tingkat kesulitan, jenis konten, dan topik; lalu urutkan sesuai kebutuhan. Semua keadaan filter tersimpan di URL sehingga bisa dibagikan dan dipulihkan."
              aside={
                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                  {String(searchItems.length).padStart(2, "0")} berkas · {stats.categories} kategori ·
                  pencarian mencakup istilah teknis
                </p>
              }
            />
          </Reveal>

          <div className="mt-12">
            <KnowledgeBrowser items={searchItems} categories={browserCategories} />
          </div>
        </div>
      </section>

      <EditorialNote />

      {/* Vehicle cross-links */}
      <section id="kendaraan" className="scroll-mt-[100px]">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
          <Reveal>
            <SectionHeading
              index="06"
              kicker="Kendaraan Tertaut / Linked Vehicles"
              title="Dari Lemari Kendaraan"
              description="Lembar arsip kendaraan PROVENANCE yang punya kaitan langsung dengan berkas pengetahuan di atas. Tautan ini bekerja dua arah: artikel menyebut kendaraan, dan halaman kendaraan menautkan kembali artikelnya."
              aside={
                <Link
                  href="/collection"
                  className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
                >
                  Buka katalog kendaraan lengkap
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              }
            />
          </Reveal>

          <VehicleKnowledgeLinks />
        </div>
      </section>
    </>
  );
}
