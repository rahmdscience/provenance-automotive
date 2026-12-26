import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const suggestions = [
  { href: "/vehicles/toyota-starlet-gt-turbo", label: "PRV-002 · Toyota Starlet GT Turbo" },
  { href: "/vehicles/ferrari-f40", label: "PRV-008 · Ferrari F40" },
  { href: "/vehicles/nissan-skyline-gtr-r34", label: "PRV-012 · Skyline GT-R R34" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100dvh-68px)] items-center overflow-hidden">
      <div
        aria-hidden
        className="bp-paper-grid pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 border-l border-ink/10 lg:block"
      />
      <span
        aria-hidden
        className="text-vertical pointer-events-none absolute right-8 top-24 hidden font-jp text-[10.5px] tracking-[0.5em] text-muted/80 xl:block"
      >
        資料が見つかりません ・ 四〇四
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.14em] right-[-0.02em] hidden select-none font-display text-[26vw] font-bold leading-none tracking-[-0.04em] text-ink/[0.04] lg:block"
      >
        404
      </span>

      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink">
            <span aria-hidden className="inline-block h-2 w-2 bg-red" />
            Kesalahan 404 / Lembar tidak ditemukan
          </p>

          <p
            aria-hidden
            className="mt-8 font-display text-[clamp(6rem,20vw,14rem)] font-bold leading-[0.78] tracking-[-0.03em] text-ink"
          >
            404<span className="text-red">.</span>
          </p>

          <h1 className="mt-8 font-display text-[clamp(2rem,4.6vw,3.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.012em] text-ink">
            Lembar arsip ini tidak ada di lemari kami.
          </h1>
          <p className="mt-5 max-w-xl text-[15.5px] leading-[1.8] text-ink/80">
            Alamat yang Anda buka mungkin salah ketik, sudah dipindahkan, atau memang belum pernah
            dicatat. Coba kembali ke beranda, atau telusuri koleksi dari awal.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="/" className="btn-square group">
              <ArrowLeft
                size={15}
                strokeWidth={1.75}
                aria-hidden
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Kembali ke beranda
            </Link>
            <Link
              href="/collection"
              className="link-editorial group font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
            >
              Buka koleksi lengkap
              <ArrowRight
                size={14}
                strokeWidth={1.75}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-12 border-t border-ink/20 pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Mungkin Anda mencari
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {suggestions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex border border-ink/25 bg-ivory/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-red hover:bg-red hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
