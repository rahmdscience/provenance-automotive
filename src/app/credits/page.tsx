import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, ExternalLink, Info } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { photos } from "@/data/photos";
import { getArchiveStats } from "@/data/stats";
import { vehicles } from "@/data/vehicles";

export const metadata: Metadata = {
  title: "Kredit & Lisensi",
  description:
    "Daftar lengkap fotografer, lisensi, dan tautan berkas asli untuk seluruh foto Wikimedia Commons yang digunakan di PROVENANCE, beserta catatan tentang gambar teknik dan sumber teks.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  const stats = getArchiveStats();

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink/15">
        <div
          aria-hidden
          className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] border-l border-ink/10 lg:block"
        />
        <div className="relative mx-auto max-w-[1600px] px-5 pb-14 pt-6 sm:px-8 lg:px-12 lg:pb-20 xl:px-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Beranda
            </Link>
            <ChevronRight size={12} strokeWidth={1.75} aria-hidden />
            <span className="text-ink">Kredit & Lisensi</span>
          </nav>

          <div className="mt-9 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink">
                <span aria-hidden className="h-2 w-2 bg-red" />
                Kredit & Lisensi / Credits & Licensing
              </p>
              <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7.2rem)] font-bold uppercase leading-[0.85] tracking-[-0.02em] text-ink">
                Sumber &
                <br />
                Atribusi<span className="text-red">.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-[15.5px] leading-[1.8] text-ink/80">
                Seluruh foto di PROVENANCE berasal dari Wikimedia Commons dan digunakan di bawah
                lisensi terbuka masing-masing berkas. Halaman ini mencantumkan fotografer, lisensi,
                dan tautan ke berkas asli untuk {stats.photos} foto yang terarsip.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-ink/20 bg-ivory/80 p-6">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <Info size={13} strokeWidth={1.75} aria-hidden className="text-red" />
                  Cara membaca halaman ini
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                  Setiap foto dicantumkan bersama judul berkas aslinya. Klik judul atau tautan
                  “berkas asli” untuk membuka halaman deskripsi di Wikimedia Commons, tempat teks
                  lisensi lengkap dan riwayat perubahan berkas tersedia.
                </p>
                <p className="mt-4 border-t border-ink/15 pt-4 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  Foto berlisensi CC BY / CC BY-SA wajib mencantumkan atribusi. Kami tidak mengklaim
                  kepemilikan atas foto-foto tersebut.
                </p>
              </div>
            </div>
          </div>

          {/* Vehicle anchors */}
          <nav
            aria-label="Lompat ke kredit per kendaraan"
            className="mt-12 flex flex-wrap gap-2"
          >
            {vehicles.map((v) => (
              <a
                key={v.slug}
                href={`#${v.slug}`}
                className="group inline-flex items-center gap-2 border border-ink/25 bg-ivory/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
              >
                <span className="text-red transition-colors group-hover:text-ivory">{v.archiveNumber}</span>
                {v.model}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Photo credits per vehicle */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {vehicles.map((vehicle, vi) => {
          const set = photos[vehicle.slug];
          if (!set) return null;
          const list = [set.hero, ...set.gallery];
          return (
            <section
              key={vehicle.slug}
              id={vehicle.slug}
              aria-labelledby={`credit-${vehicle.slug}`}
              className="scroll-mt-[96px] border-t border-ink/20 py-12 first:border-t-0 lg:py-16"
            >
              <Reveal>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      <span className="text-red">{String(vi + 1).padStart(2, "0")}</span>
                      <span aria-hidden className="h-px w-5 bg-ink/25" />
                      <span>{vehicle.archiveNumber}</span>
                      <span aria-hidden className="h-px w-5 bg-ink/25" />
                      <span>{list.length} foto</span>
                    </p>
                    <h2
                      id={`credit-${vehicle.slug}`}
                      className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold uppercase leading-[0.92] text-ink"
                    >
                      {vehicle.manufacturer} {vehicle.model}
                    </h2>
                  </div>
                  <Link
                    href={`/vehicles/${vehicle.slug}`}
                    className="link-editorial group w-fit font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink"
                  >
                    Buka arsip kendaraan
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </Reveal>

              <ul className="mt-8 border-t border-ink/20">
                {list.map((photo, pi) => (
                  <li
                    key={photo.src}
                    className="grid grid-cols-1 gap-4 border-b border-ink/15 py-5 sm:grid-cols-[112px_1fr_auto] sm:items-center sm:gap-6"
                  >
                    <div className="relative aspect-[4/3] w-[112px] overflow-hidden border border-ink/15 bg-sand/25">
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                        <span className="text-red">
                          {pi === 0 ? "Foto Utama" : `Galeri ${String(pi).padStart(2, "0")}`}
                        </span>
                        <span className="border border-ink/25 px-1.5 py-0.5 text-[9px] text-ink">
                          {photo.license}
                        </span>
                      </p>
                      <p className="mt-2 text-[14.5px] font-medium leading-snug text-ink">
                        {photo.caption}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-snug text-ink/70">
                        Foto: <span className="font-medium text-ink">{photo.author}</span> · Wikimedia
                        Commons
                      </p>
                      <a
                        href={photo.sourceUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-2 inline-flex max-w-full items-center gap-2 break-all font-mono text-[10px] tracking-[0.04em] text-muted underline decoration-ink/20 underline-offset-4 transition-colors hover:text-red hover:decoration-red"
                      >
                        <ExternalLink size={12} strokeWidth={1.75} aria-hidden className="shrink-0" />
                        {photo.title}
                      </a>
                    </div>

                    <a
                      href={photo.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Buka berkas asli ${photo.title} di Wikimedia Commons`}
                      className="inline-flex h-9 w-fit items-center gap-2 border border-ink/25 px-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
                    >
                      Berkas asli
                      <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* Notes on text, illustrations, trademarks */}
      <section className="border-t border-ink/20 bg-ivory">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-20 xl:px-16">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-1.5 w-1.5 bg-red" />
              Catatan lain
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold uppercase leading-[0.92] text-ink">
              Teks, Ilustrasi & Merek
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div className="border-t border-ink/20 pt-5">
              <h3 className="font-display text-[1.3rem] font-semibold uppercase leading-tight text-ink">
                Sumber teks
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                Narasi ikhtisar, sejarah, dan spesifikasi disusun ulang dalam bahasa Indonesia
                berdasarkan rujukan yang dicantumkan pada setiap halaman kendaraan — terutama
                artikel Wikipedia berbahasa Inggris dan berkas Wikimedia Commons. Teks arsip ditulis
                ulang secara editorial dan bukan salinan mentah sumber.
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                Teks Wikipedia tersedia di bawah lisensi CC BY-SA; atribusi lengkap dapat ditemukan
                pada halaman riwayat artikel masing-masing.
              </p>
            </div>
            <div className="border-t border-ink/20 pt-5">
              <h3 className="font-display text-[1.3rem] font-semibold uppercase leading-tight text-ink">
                Gambar teknik
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                Lembar gambar teknik empat tampak pada setiap halaman kendaraan adalah gambar arsip
                yang disajikan di PROVENANCE. Lembar tersebut bukan blueprint pabrikan asli, bukan
                hasil pindaian dokumen arsip, dan tidak berskala teknik resmi.
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                Angka dimensi pada lembar mengikuti data spesifikasi kendaraan yang tersedia, dengan
                satuan milimeter (mm), dan tidak boleh dijadikan acuan restorasi atau rekayasa.
              </p>
            </div>
            <div className="border-t border-ink/20 pt-5">
              <h3 className="font-display text-[1.3rem] font-semibold uppercase leading-tight text-ink">
                Merek dagang
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                Nama pabrikan, nama model, logo, dan tanda dagang lain adalah milik pemegang
                haknya masing-masing. Penggunaan nama tersebut di sini semata-mata untuk identifikasi
                dan tujuan editorial.
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-ink/80">
                PROVENANCE tidak berafiliasi dengan, tidak disponsori oleh, dan tidak mewakili
                pabrikan atau fotografer mana pun.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
