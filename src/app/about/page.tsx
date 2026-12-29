import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, AtSign, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { creator } from "@/data/creator";
import { getArchiveStats, getManufacturers } from "@/data/stats";

export const metadata: Metadata = {
  title: "Tentang Arsip",
  description:
    "Filosofi, metodologi, dan kebijakan data PROVENANCE: arsip digital independen tentang mobil klasik dengan sumber terverifikasi, foto berlisensi, dan gambar teknik yang jujur. Dibuat oleh Rahmad Sains Al Hafidz.",
  authors: [{ name: creator.name, url: creator.instagram.url }],
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Akurasi di atas sensasi",
    text: "Setiap angka, tanggal, dan klaim sejarah berusaha kami lacak ke sumber publik yang dapat diperiksa — terutama artikel ensiklopedia dan basis data kendaraan. Bila sebuah data belum dapat diverifikasi, kami menuliskannya sebagai “Not available” daripada mengisi celah dengan perkiraan yang terdengar meyakinkan.",
  },
  {
    title: "Konteks, bukan sekadar angka",
    text: "Spesifikasi hanya bermakna bila ditempatkan dalam zamannya. Karena itu setiap entri memuat ikhtisar editorial, latar belakang sejarah, dan catatan versi yang menjelaskan mengapa dua mobil dengan nama sama bisa memiliki tenaga, bobot, atau dimensi berbeda.",
  },
  {
    title: "Visual yang dapat dipertanggungjawabkan",
    text: "Foto yang kami pakai adalah foto berlisensi terbuka dari Wikimedia Commons, lengkap dengan nama fotografer dan tautan berkas. Kami tidak memakai foto stok berbayar, foto hasil pencarian gambar, atau gambar kendaraan lain sebagai pengganti.",
  },
  {
    title: "Independen, tanpa jual beli",
    text: "PROVENANCE tidak menjual kendaraan, tidak menampilkan harga, tidak memuat tautan afiliasi, dan tidak menerima penempatan iklan dari dealer. Tidak ada tombol “hubungi penjual” — hanya arsip yang bisa dibaca dan ditelusuri.",
  },
];

const methodSteps = [
  {
    code: "M-01",
    title: "Pemilihan entri",
    text: "Kendaraan dipilih karena pengaruhnya terhadap desain, rekayasa, atau budaya otomotif — bukan karena popularitas pasar atau potensi komersial.",
  },
  {
    code: "M-02",
    title: "Pencatatan sumber",
    text: "Setiap entri baru dimulai dengan mengumpulkan rujukan: artikel utama, catatan varian, dan berkas foto Commons yang lisensinya jelas.",
  },
  {
    code: "M-03",
    title: "Verifikasi & catatan versi",
    text: "Angka spesifikasi dicocokkan lintas sumber. Bila sumber berbeda antar tahun model atau pasar, perbedaannya ditulis eksplisit di kolom spesifikasi dan catatan versi.",
  },
  {
    code: "M-04",
    title: "Kurasi visual & gambar teknik",
    text: "Foto dipilih manual untuk memastikan kendaraannya benar dan kualitasnya memadai. Gambar teknik disusun sebagai lembar empat tampak dan diberi label sebagai arsip — bukan blueprint pabrikan.",
  },
];

const dataPolicy = [
  {
    title: "Data & spesifikasi",
    code: "DP-01",
    text: "Nilai ditulis dengan satuan konsisten: PS untuk tenaga, Nm untuk torsi, km/jam untuk kecepatan, detik untuk akselerasi, kg untuk bobot, dan mm untuk dimensi. Nilai yang tidak tersedia ditulis persis “Not available”.",
  },
  {
    title: "Foto & lisensi",
    code: "DP-02",
    text: "Foto berasal dari Wikimedia Commons dengan lisensi CC BY, CC BY-SA, CC0, atau domain publik. Atribusi lengkap ditampilkan di penampil galeri dan di halaman Kredit & Lisensi.",
  },
  {
    title: "Gambar teknik",
    code: "DP-03",
    text: "Lembar gambar teknik empat tampak (depan, belakang, samping, atas) adalah gambar arsip yang disajikan di PROVENANCE, bukan blueprint pabrik. Lembar tidak berskala teknik resmi dan tidak untuk keperluan restorasi atau rekayasa.",
  },
  {
    title: "Koreksi",
    code: "DP-04",
    text: "Arsip ini bersifat hidup. Jika Anda menemukan data yang keliru atau sumber yang lebih baik, koreksi dicatat pada entri terkait dengan mengubah angka dan, bila perlu, catatan versinya.",
  },
];

export default function AboutPage() {
  const stats = getArchiveStats();
  const manufacturers = getManufacturers();

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink/15">
        <div
          aria-hidden
          className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] border-l border-ink/10 lg:block"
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
            <span className="text-ink">Tentang</span>
          </nav>

          <div className="mt-9 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink">
                <span aria-hidden className="h-2 w-2 bg-red" />
                Tentang Arsip / About the Archive
              </p>
              <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7.4rem)] font-bold uppercase leading-[0.85] tracking-[-0.02em] text-ink">
                Arsip, Bukan
                <br />
                Katalog Jual Beli<span className="text-red">.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-[16px] leading-[1.8] text-ink/80">
                PROVENANCE adalah arsip digital independen tentang kendaraan yang layak dibaca
                ulang — bukan sekadar dilihat. Kami mendokumentasikan desain, rekayasa, dan konteks
                sejarah mobil klasik dalam format editorial museum: tenang, terukur, dan dapat
                ditelusuri.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="border border-ink/20 bg-ivory/80 p-6">
                <p className="font-jp text-[11px] tracking-[0.4em] text-muted">
                  自動車アーカイブ ・ 保存版
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-ink/15 pt-5">
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Berdiri
                    </dt>
                    <dd className="mt-1 font-display text-[34px] font-semibold leading-none text-ink">
                      2026
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Entri aktif
                    </dt>
                    <dd className="mt-1 font-display text-[34px] font-semibold leading-none text-ink">
                      {String(stats.vehicles).padStart(2, "0")}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Foto terarsip
                    </dt>
                    <dd className="mt-1 font-display text-[34px] font-semibold leading-none text-ink">
                      {String(stats.photos).padStart(2, "0")}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Kategori
                    </dt>
                    <dd className="mt-1 font-display text-[34px] font-semibold leading-none text-ink">
                      {String(stats.categories).padStart(2, "0")}
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 border-t border-ink/15 pt-4 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  Dibangun sebagai proyek editorial statis. Tanpa akun, tanpa keranjang, tanpa iklan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-b border-ink/15 bg-paper">
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
          <Reveal>
            <SectionHeading
              index="01"
              kicker="Filosofi / Philosophy"
              title="Empat Prinsip Editorial"
              description="Arsip ini dibangun di atas empat komitmen sederhana. Keempatnya menjelaskan mengapa halaman-halaman di sini mungkin terasa berbeda dari situs otomotif pada umumnya."
              aside={
                <p className="font-jp text-[11px] tracking-[0.4em] text-muted">
                  編集方針 ・ 四つの原則
                </p>
              }
            />
          </Reveal>

          <ol className="mt-14 border-t border-ink/20">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <li className="grid grid-cols-1 gap-5 border-b border-ink/20 py-8 sm:grid-cols-[110px_1fr] sm:gap-8 lg:grid-cols-[160px_1fr] lg:py-10">
                  <div className="flex items-start gap-3 sm:flex-col sm:gap-2">
                    <span className="font-display text-[clamp(2.6rem,4.4vw,3.8rem)] font-bold leading-[0.8] tracking-[-0.02em] text-red">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted sm:mt-0">
                      Prinsip
                    </span>
                  </div>
                  <div className="max-w-3xl">
                    <h3 className="font-display text-[clamp(1.6rem,2.8vw,2.35rem)] font-semibold uppercase leading-[1.0] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[15.5px] leading-[1.85] text-ink/80">{item.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Methodology */}
      <section className="border-b border-ink/15 bg-ivory">
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
          <Reveal>
            <SectionHeading
              index="02"
              kicker="Metodologi / Methodology"
              title="Bagaimana Satu Entri Disusun"
              description="Setiap lembar arsip melewati alur kerja yang sama sebelum diterbitkan. Tidak ada entri yang dibuat otomatis atau disalin mentah-mentah dari satu sumber."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {methodSteps.map((step, i) => (
              <Reveal key={step.code} delay={i * 0.06}>
                <article className="flex h-full flex-col border-t-2 border-ink pt-5">
                  <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    <span className="text-red">{step.code}</span>
                    <span>0{i + 1} / 04</span>
                  </p>
                  <h3 className="mt-6 font-display text-[clamp(1.5rem,2.3vw,1.95rem)] font-semibold uppercase leading-[1.02] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink/80">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 border border-ink/20 bg-paper p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                    Cakupan saat ini
                  </p>
                  <p className="mt-4 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold uppercase leading-[1.0] text-ink">
                    {stats.vehicles} kendaraan, {stats.manufacturers} pabrikan, {stats.countries} negara.
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Pabrikan yang terwakili dalam arsip
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {manufacturers.map((m) => (
                      <li
                        key={m}
                        className="border border-ink/25 bg-ivory px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink"
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[14px] leading-relaxed text-ink/75">
                    Rentang produksi kendaraan yang terarsip membentang dari{" "}
                    {stats.productionRange.start} hingga {stats.productionRange.end}.
                    Fokus utama saat ini adalah mobil sport dan GT klasik dari Jepang, Eropa, dan
                    Amerika Utara. Kategori yang belum terisi dibiarkan kosong secara terbuka.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Data & visual policy */}
      <section className="border-b border-ink/15 bg-paper">
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
          <Reveal>
            <SectionHeading
              index="03"
              kicker="Kebijakan Data & Visual / Data Policy"
              title="Apa yang Kami Pakai, Apa yang Kami Tolak"
              aside={
                <Link
                  href="/credits"
                  className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
                >
                  Lihat kredit & lisensi lengkap
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 border-l border-t border-ink/20 md:grid-cols-2">
            {dataPolicy.map((item, i) => (
              <Reveal key={item.code} delay={(i % 2) * 0.06}>
                <article className="flex h-full flex-col border-b border-r border-ink/20 p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-red">
                      {item.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      0{i + 1} / 04
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold uppercase leading-[1.0] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[14.5px] leading-[1.8] text-ink/80">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 grid grid-cols-1 gap-8 bg-ink p-7 text-ivory sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Yang tidak akan Anda temukan di sini
                </p>
                <p className="mt-4 font-display text-[clamp(1.6rem,2.9vw,2.4rem)] font-semibold uppercase leading-[1.02] text-ivory">
                  Tidak ada harga, tidak ada tautan afiliasi, tidak ada tombol “beli sekarang”.
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ivory/75 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {[
                  "Tanpa daftar harga & penilaian",
                  "Tanpa tautan afiliasi / sponsor",
                  "Tanpa iklan pihak ketiga",
                  "Tanpa akun & data pribadi",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 border-b border-ivory/15 pb-2.5">
                    <span aria-hidden className="h-px w-4 bg-red" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Creator / Colophon */}
      <section
        id="pembuat"
        aria-labelledby="pembuat-title"
        className="relative scroll-mt-[68px] overflow-hidden border-b border-ink/15 bg-ivory"
      >
        {/* Watermark nama pembuat */}
        <p
          aria-hidden
          className="pointer-events-none absolute -bottom-[0.16em] left-1/2 w-full -translate-x-1/2 select-none whitespace-nowrap text-center font-display text-[17.5vw] font-bold uppercase leading-none tracking-[-0.02em] text-ink/[0.055]"
        >
          {creator.name}
        </p>

        <div className="relative mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
          <Reveal>
            <SectionHeading
              index="04"
              kicker="Tentang Pembuat / Colophon"
              title="Satu Orang di Balik Arsip"
              description="Arsip ini bukan karya lembaga atau redaksi besar. Ia dirawat satu orang — mahasiswa yang menelusuri data, memilih foto, menulis, dan membangun situsnya sendiri."
              aside={
                <p className="font-jp text-[11px] tracking-[0.4em] text-muted">
                  制作者 ・ 編集後記
                </p>
              }
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Profil */}
            <Reveal className="lg:col-span-7">
              <article className="relative flex h-full flex-col border border-ink/20 bg-paper p-6 sm:p-8 lg:p-10">
                <span
                  aria-hidden
                  className="absolute right-5 top-5 hidden -rotate-3 sm:block"
                >
                  <span className="stamp text-[8.5px] text-red/80">
                    Pembuat Asli
                    <br />
                    Provenance · 2026
                  </span>
                </span>

                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Nama di balik arsip
                </p>

                <h3
                  id="pembuat-title"
                  className="mt-6 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.015em] text-ink sm:pr-32"
                >
                  {creator.nameLines[0]}
                  <br />
                  {creator.nameLines[1]}
                  <span className="text-red">.</span>
                </h3>

                <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  {creator.role}
                </p>

                <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.85] text-ink/80">
                  {creator.bio}
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink/15 pt-6 sm:grid-cols-4">
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Usia
                    </dt>
                    <dd className="mt-1.5 font-display text-[clamp(1.6rem,2.4vw,2rem)] font-semibold leading-none text-ink">
                      {creator.age} tahun
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Status
                    </dt>
                    <dd className="mt-1.5 font-display text-[clamp(1.6rem,2.4vw,2rem)] font-semibold leading-none text-ink">
                      Mahasiswa
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Program
                    </dt>
                    <dd className="mt-1.5 text-[14px] font-medium leading-snug text-ink">
                      Teknik Kimia
                      <br />
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {creator.studySemester}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                      Instagram
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={creator.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial font-mono text-[12px] tracking-[0.06em] text-ink transition-colors hover:text-red"
                      >
                        {creator.instagram.handle}
                        <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
                      </a>
                    </dd>
                  </div>
                </dl>

                <p className="mt-8 border-t border-ink/15 pt-5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  Kolofon — {creator.name} · {creator.studyShort} {creator.studyProgram} ·{" "}
                  {creator.instagram.handle}
                </p>
              </article>
            </Reveal>

            {/* Minat & selera */}
            <Reveal className="lg:col-span-5" delay={0.08}>
              <aside className="flex h-full flex-col border border-ink/20 bg-ink p-6 text-ivory sm:p-8 lg:p-10">
                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/55">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Minat & selera
                </p>
                <h3 className="mt-5 font-display text-[clamp(1.9rem,3.1vw,2.6rem)] font-semibold uppercase leading-[0.94] text-ivory">
                  Tiga Hal yang Menyusun Arsip Ini
                </h3>

                <ol className="mt-6 border-t border-ivory/15">
                  {creator.interests.map((item, i) => (
                    <li
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 border-b border-ivory/15 py-3"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] tracking-[0.16em] text-red">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ivory">
                          {item.label}
                        </span>
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ivory/45">
                        {item.en}
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/50">
                    Tipe bodi yang disukai
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {creator.favoredBodyTypes.map((type) => (
                      <li
                        key={type}
                        className="inline-flex items-center gap-2 border border-ivory/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory"
                      >
                        <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                        {type}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/50">
                    Kurang diminati
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {creator.lessFavoredBodyTypes.map((type) => (
                      <li
                        key={type}
                        className="border border-ivory/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/40 line-through decoration-red/80 decoration-1"
                      >
                        {type}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-[13px] leading-relaxed text-ivory/55">
                  {creator.tasteNote}
                </p>

                <div className="mt-auto pt-8">
                  <a
                    href={creator.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 border border-ivory/30 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-red hover:bg-red"
                  >
                    <AtSign size={15} strokeWidth={1.75} aria-hidden />
                    {creator.instagram.handle}
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                  <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ivory/35">
                    Instagram pembuat — buka di tab baru
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ivory">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:px-12 xl:px-16">
          <div>
            <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
              <span aria-hidden className="h-1.5 w-1.5 bg-red" />
              Mulai membaca
            </p>
            <p className="mt-3 max-w-2xl font-display text-[clamp(1.7rem,3.2vw,2.7rem)] font-semibold uppercase leading-[1.0] text-ink">
              {stats.vehicles} lembar arsip menanti untuk ditelusuri.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/collection" className="btn-square group shrink-0">
              Buka koleksi
              <ArrowRight
                size={15}
                strokeWidth={1.75}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/categories"
              className="link-editorial font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
            >
              Lihat kategori
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
