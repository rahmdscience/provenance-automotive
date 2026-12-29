import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { ArchiveStats } from "@/components/home/ArchiveStats";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { HeroSection } from "@/components/home/HeroSection";
import { getArchiveStats } from "@/data/stats";

export const metadata: Metadata = {
  title: "PROVENANCE — The Golden Age of Automobiles",
  description:
    "Arsip digital kendaraan klasik dan legendaris: Toyota Starlet GT Turbo, Skyline GT-R, Porsche 911 Carrera RS 2.7, Ferrari F40, hingga Lamborghini Countach. Sejarah, spesifikasi terverifikasi, foto berlisensi, dan pelat ilustrasi teknik.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const stats = getArchiveStats();

  return (
    <>
      <HeroSection />
      <FeaturedCollection />
      <CategoryIndex />
      <ArchiveStats />
      <AboutTeaser />

      <section className="border-b border-ink/15 bg-paper">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:px-12 xl:px-16">
          <div>
            <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-1.5 w-1.5 bg-red" />
              Mulai Penelusuran
            </p>
            <p className="mt-3 max-w-2xl font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold uppercase leading-[1.02] text-ink">
              {stats.vehicles} kendaraan. Satu standar pencatatan.
            </p>
          </div>
          <Link href="/collection" className="btn-square group shrink-0">
            Buka Koleksi Lengkap
            <ArrowRight
              size={15}
              strokeWidth={1.75}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
