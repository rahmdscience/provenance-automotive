import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlueprintSection } from "@/components/vehicle/BlueprintSection";
import { FunFacts } from "@/components/vehicle/FunFacts";
import { GalleryLightbox } from "@/components/vehicle/GalleryLightbox";
import { HistorySection } from "@/components/vehicle/HistorySection";
import { OverviewSection } from "@/components/vehicle/OverviewSection";
import { RelatedVehicles } from "@/components/vehicle/RelatedVehicles";
import { SpecTable } from "@/components/vehicle/SpecTable";
import { VehicleHero } from "@/components/vehicle/VehicleHero";
import { VehiclePager } from "@/components/vehicle/VehiclePager";
import { VehicleSubNav, type SubNavItem } from "@/components/vehicle/VehicleSubNav";
import { VehicleKnowledge } from "@/components/knowledge/VehicleKnowledge";
import { photos } from "@/data/photos";
import { formatProduction, getVehicleBySlug, vehicles } from "@/data/vehicles";

interface VehiclePageProps {
  params: Promise<{ slug: string }>;
}

// Vehicle content depends on the route slug, so allow the segment to block.
export const instant = false;

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: VehiclePageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();
  const title = `${vehicle.manufacturer} ${vehicle.model} — ${vehicle.epithet}`;
  const description = `${vehicle.description} Arsip ${vehicle.archiveNumber}: sejarah, spesifikasi lengkap, gambar teknik, dan galeri foto ${vehicle.manufacturer} ${vehicle.model} (${formatProduction(vehicle)}).`;
  const heroPhoto = photos[vehicle.slug]?.hero;
  const ogImage = heroPhoto
    ? { url: vehicle.heroImage, width: 1920, height: Math.round(1920 / heroPhoto.aspect) }
    : { url: vehicle.heroImage, width: 1600, height: 1067 };
  return {
    title,
    description,
    alternates: { canonical: `/vehicles/${vehicle.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/vehicles/${vehicle.slug}`,
      images: [
        {
          ...ogImage,
          alt: `${vehicle.manufacturer} ${vehicle.model} — foto arsip ${vehicle.archiveNumber}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [vehicle.heroImage],
    },
  };
}

const subNavItems: SubNavItem[] = [
  { id: "ikhtisar", index: "01", label: "Ikhtisar", jp: "概要" },
  { id: "sejarah", index: "02", label: "Sejarah", jp: "歴史" },
  { id: "spesifikasi", index: "03", label: "Spesifikasi", jp: "仕様" },
  { id: "blueprint", index: "04", label: "Gambar Teknik", jp: "図面" },
  { id: "fakta", index: "05", label: "Fakta", jp: "豆知識" },
  { id: "galeri", index: "06", label: "Galeri", jp: "写真" },
  { id: "terkait", index: "07", label: "Terkait", jp: "関連" },
  { id: "pengetahuan", index: "08", label: "Pengetahuan", jp: "知識" },
];

export default async function VehiclePage({ params }: VehiclePageProps) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const heroPhoto = photos[vehicle.slug]?.hero;

  return (
    <article aria-labelledby="vehicle-title" className="bg-paper">
      <VehicleHero vehicle={vehicle} />
      <VehicleSubNav items={subNavItems} />
      <OverviewSection vehicle={vehicle} />
      <HistorySection vehicle={vehicle} />
      <SpecTable vehicle={vehicle} />
      <BlueprintSection vehicle={vehicle} />
      <FunFacts vehicle={vehicle} />
      <GalleryLightbox vehicle={vehicle} heroPhoto={heroPhoto} />
      <RelatedVehicles vehicle={vehicle} />
      <VehicleKnowledge vehicle={vehicle} />
      <VehiclePager slug={vehicle.slug} />
    </article>
  );
}
