import type { Metadata } from "next";
import { listMediaAssets } from "@/lib/cms/media";
import { MediaManager } from "./MediaManager";

export const metadata: Metadata = { title: "Perpustakaan Media" };
export const instant = false;

export default async function AdminMediaPage() {
  const assets = await listMediaAssets();
  return (
    <div className="space-y-6">
      <div className="border-b border-ink/20 pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-red">Media / Library</p>
        <h1 className="mt-2 font-display text-[clamp(2.1rem,5vw,3.4rem)] font-bold uppercase leading-[0.92] text-ink">
          Perpustakaan Media<span className="text-red">.</span>
        </h1>
        <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-ink/70">
          Simpan dan kelola gambar editorial untuk hero serta blok gambar artikel UNDER THE HOOD.
          Berkas disimpan di Cloudflare KV pada produksi dan di <code className="font-mono text-[11px]">.cms/media</code>{" "}
          saat pengembangan lokal.
        </p>
      </div>
      <MediaManager initialAssets={assets} />
    </div>
  );
}
