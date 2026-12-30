import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Masuk · Meja Editorial",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-dvh flex-1 items-center justify-center bg-paper px-5 py-12">
      <div className="w-full max-w-md">
        <div className="border border-ink/25 bg-ivory">
          <div className="flex items-center justify-between gap-4 border-b border-ink/20 bg-ink px-5 py-3.5 text-ivory">
            <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em]">
              <LockKeyhole size={14} strokeWidth={1.75} aria-hidden />
              Meja Editorial
            </p>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ivory/60">
              UNDER THE HOOD
            </span>
          </div>

          <div className="px-5 py-7 sm:px-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red">
              PROVENANCE · Akses Terbatas
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,7vw,2.7rem)] font-bold uppercase leading-[0.95] text-ink">
              Masuk Kurator<span className="text-red">.</span>
            </h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink/75">
              Ruang kerja untuk menyunting berkas UNDER THE HOOD: draf, jadwal terbit, pratinjau,
              perpustakaan media, dan pengaturan kategori.
            </p>

            <div className="mt-7">
              <LoginForm />
            </div>

            <p className="mt-6 border-t border-ink/15 pt-4 text-[12px] leading-relaxed text-muted">
              Sesi admin disimpan sebagai cookie bertanda tangan HMAC dan berlaku 12 jam. Kredensial
              diatur lewat variabel lingkungan, bukan di dalam basis kode.
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink/75 transition-colors hover:text-red"
        >
          <ArrowLeft size={13} strokeWidth={1.75} aria-hidden />
          Kembali ke arsip publik
        </Link>
      </div>
    </div>
  );
}
