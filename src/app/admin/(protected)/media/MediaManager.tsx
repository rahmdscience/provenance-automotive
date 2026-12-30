"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { CheckCircle2, ImagePlus, Pencil, Trash2, TriangleAlert, Upload } from "lucide-react";
import type { MediaAsset } from "@/lib/cms/media";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function MediaManager({ initialAssets }: { initialAssets: MediaAsset[] }) {
  const [assets, setAssets] = useState<MediaAsset[]>(initialAssets);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState({ alt: "", caption: "", credit: "" });
  const [cardError, setCardError] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleUpload(form: HTMLFormElement) {
    const formData = new FormData(form);
    const files = formData.getAll("file").filter((item): item is File => item instanceof File && item.size > 0);
    if (files.length === 0) {
      setUploadMessage({ kind: "error", text: "Pilih minimal satu berkas gambar." });
      return;
    }
    setUploading(true);
    setUploadMessage(null);
    const errors: string[] = [];
    const added: MediaAsset[] = [];
    for (const file of files) {
      const body = new FormData();
      body.set("file", file);
      body.set("alt", String(formData.get("alt") ?? ""));
      body.set("caption", String(formData.get("caption") ?? ""));
      body.set("credit", String(formData.get("credit") ?? ""));
      try {
        const response = await fetch("/api/admin/media", { method: "POST", body });
        const payload = (await response.json()) as { asset?: MediaAsset; error?: string };
        if (!response.ok || !payload.asset) {
          errors.push(`${file.name}: ${payload.error ?? "gagal diunggah"}`);
        } else {
          added.push(payload.asset);
        }
      } catch {
        errors.push(`${file.name}: gangguan jaringan`);
      }
    }
    if (added.length > 0) {
      setAssets((current) => [...added, ...current]);
      form.reset();
    }
    setUploading(false);
    if (errors.length > 0) {
      setUploadMessage({
        kind: errors.length === files.length ? "error" : "ok",
        text: `${added.length} berkas terunggah. Gagal: ${errors.join("; ")}`,
      });
    } else {
      setUploadMessage({ kind: "ok", text: `${added.length} berkas berhasil diunggah.` });
    }
  }

  function startEdit(asset: MediaAsset) {
    setEditingId(asset.id);
    setEditDraft({ alt: asset.alt, caption: asset.caption ?? "", credit: asset.credit ?? "" });
    setCardError((current) => ({ ...current, [asset.id]: "" }));
  }

  async function saveEdit(asset: MediaAsset) {
    setCardError((current) => ({ ...current, [asset.id]: "" }));
    try {
      const response = await fetch(`/api/admin/media/${asset.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editDraft),
      });
      const payload = (await response.json()) as { asset?: MediaAsset; error?: string };
      if (!response.ok || !payload.asset) {
        setCardError((current) => ({ ...current, [asset.id]: payload.error ?? "Gagal menyimpan metadata." }));
        return;
      }
      setAssets((current) => current.map((item) => (item.id === asset.id ? payload.asset! : item)));
      setEditingId(null);
    } catch {
      setCardError((current) => ({ ...current, [asset.id]: "Gangguan jaringan." }));
    }
  }

  async function removeAsset(asset: MediaAsset) {
    if (!window.confirm(`Hapus media "${asset.filename}"? Tindakan ini tidak dapat dibatalkan.`)) return;
    setCardError((current) => ({ ...current, [asset.id]: "" }));
    try {
      const response = await fetch(`/api/admin/media/${asset.id}`, { method: "DELETE" });
      const payload = (await response.json()) as { error?: string; ok?: boolean };
      if (!response.ok || !payload.ok) {
        setCardError((current) => ({ ...current, [asset.id]: payload.error ?? "Gagal menghapus media." }));
        return;
      }
      setAssets((current) => current.filter((item) => item.id !== asset.id));
    } catch {
      setCardError((current) => ({ ...current, [asset.id]: "Gangguan jaringan." }));
    }
  }

  return (
    <div className="space-y-6">
      <section className="admin-card p-4 sm:p-5">
        <h2 className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ink">
          Unggah Media Baru
        </h2>
        <p className="mt-2 max-w-3xl text-[12.5px] leading-relaxed text-ink/70">
          Format yang diterima: JPEG, PNG, WebP, AVIF, GIF (SVG sengaja ditolak demi keamanan), maksimum
          12 MB per berkas. Dimensi asli dibaca dari berkas dan disimpan bersama media. Alt text wajib
          diisi di sini atau di editor artikel sebelum diterbitkan.
        </p>
        <form
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          onSubmit={(event) => {
            event.preventDefault();
            void handleUpload(event.currentTarget);
          }}
        >
          <label className="block lg:col-span-2">
            <span className="admin-label">Berkas gambar (bisa beberapa sekaligus)</span>
            <input
              ref={fileInputRef}
              type="file"
              name="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              className="admin-input py-2 text-[12px]"
              required
            />
          </label>
          <label className="block">
            <span className="admin-label">Alt text default (opsional)</span>
            <input name="alt" className="admin-input" placeholder="Deskripsi faktual gambar" />
          </label>
          <label className="block">
            <span className="admin-label">Kredit / sumber (opsional)</span>
            <input name="credit" className="admin-input" placeholder="mis. Foto: koleksi pribadi" />
          </label>
          <label className="block sm:col-span-2 lg:col-span-3">
            <span className="admin-label">Caption default (opsional)</span>
            <input name="caption" className="admin-input" placeholder="Keterangan singkat" />
          </label>
          <div className="flex items-end">
            <button type="submit" disabled={uploading} className="admin-btn admin-btn-primary w-full justify-center">
              <Upload size={13} aria-hidden />
              {uploading ? "Mengunggah…" : "Unggah"}
            </button>
          </div>
        </form>
        {uploadMessage && (
          <p
            role="status"
            className={`mt-3 flex items-start gap-2 border px-3 py-2 text-[12.5px] leading-relaxed ${
              uploadMessage.kind === "ok"
                ? "border-ink/25 bg-paper text-ink"
                : "border-red/40 bg-red/10 text-red"
            }`}
          >
            {uploadMessage.kind === "ok" ? (
              <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden />
            ) : (
              <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden />
            )}
            {uploadMessage.text}
          </p>
        )}
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/20 pb-3">
          <div>
            <h2 className="font-display text-[1.5rem] font-semibold uppercase leading-none text-ink">
              Perpustakaan ({String(assets.length).padStart(2, "0")})
            </h2>
            <p className="mt-1.5 text-[12.5px] text-ink/65">
              Media disajikan dari <code className="font-mono text-[11px]">/media/&lt;key&gt;</code>{" "}
              dengan cache imutabel. Media yang masih dirujuk artikel tidak dapat dihapus.
            </p>
          </div>
          <Link href="/admin/articles" className="admin-btn">
            Ke daftar artikel
          </Link>
        </div>

        {assets.length === 0 ? (
          <div className="admin-card mt-4 px-5 py-10 text-center">
            <ImagePlus size={22} className="mx-auto text-muted" aria-hidden />
            <p className="mt-3 font-display text-[1.4rem] font-semibold uppercase text-ink">
              Belum ada media
            </p>
            <p className="mt-1.5 text-[13px] text-muted">
              Unggah gambar pertama lewat formulir di atas, lalu pilih dari editor artikel.
            </p>
          </div>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {assets.map((asset) => {
              const editing = editingId === asset.id;
              return (
                <li key={asset.id} className="admin-card flex flex-col">
                  <div
                    className="relative w-full overflow-hidden border-b border-ink/15 bg-sand/25"
                    style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
                  >
                    <Image
                      src={`/media/${asset.key}`}
                      alt={asset.alt || asset.filename}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-3.5">
                    <p className="truncate font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink">
                      {asset.filename}
                    </p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                      {asset.width}×{asset.height} · {formatBytes(asset.size)} · {asset.mimeType} ·{" "}
                      {formatDate(asset.createdAt)}
                    </p>
                    <p className="break-all font-mono text-[9.5px] text-muted">/media/{asset.key}</p>

                    {editing ? (
                      <div className="mt-2 space-y-2 border-t border-ink/15 pt-3">
                        <label className="block">
                          <span className="admin-label">Alt text</span>
                          <textarea
                            value={editDraft.alt}
                            rows={2}
                            onChange={(event) => setEditDraft((d) => ({ ...d, alt: event.target.value }))}
                            className="admin-input"
                          />
                        </label>
                        <label className="block">
                          <span className="admin-label">Caption</span>
                          <input
                            value={editDraft.caption}
                            onChange={(event) => setEditDraft((d) => ({ ...d, caption: event.target.value }))}
                            className="admin-input"
                          />
                        </label>
                        <label className="block">
                          <span className="admin-label">Kredit</span>
                          <input
                            value={editDraft.credit}
                            onChange={(event) => setEditDraft((d) => ({ ...d, credit: event.target.value }))}
                            className="admin-input"
                          />
                        </label>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => void saveEdit(asset)} className="admin-btn admin-btn-primary">
                            Simpan metadata
                          </button>
                          <button type="button" onClick={() => setEditingId(null)} className="admin-btn">
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-1 space-y-1 text-[12px] leading-snug text-ink/75">
                        <p>
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">Alt: </span>
                          {asset.alt || <span className="text-red">belum diisi</span>}
                        </p>
                        {asset.caption && <p>{asset.caption}</p>}
                        {asset.credit && (
                          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">{asset.credit}</p>
                        )}
                      </div>
                    )}

                    {cardError[asset.id] && (
                      <p role="alert" className="border border-red/40 bg-red/10 px-2 py-1.5 text-[11.5px] leading-snug text-red">
                        {cardError[asset.id]}
                      </p>
                    )}

                    {!editing && (
                      <div className="mt-auto flex flex-wrap gap-2 border-t border-ink/15 pt-3">
                        <button type="button" onClick={() => startEdit(asset)} className="admin-btn">
                          <Pencil size={12} aria-hidden />
                          Sunting metadata
                        </button>
                        <button
                          type="button"
                          onClick={() => void removeAsset(asset)}
                          className="admin-btn admin-btn-danger"
                        >
                          <Trash2 size={12} aria-hidden />
                          Hapus
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
