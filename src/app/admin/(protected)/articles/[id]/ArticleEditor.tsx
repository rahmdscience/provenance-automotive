"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  ImagePlus,
  Plus,
  Save,
  Send,
  Trash2,
  TriangleAlert,
  X,
} from "lucide-react";
import type {
  ArticleBlock,
  ArticleReference,
  ArticleStatus,
  ContentType,
  Difficulty,
  KnowledgeArticle,
  KnowledgeCategoryId,
  ReferenceType,
} from "@/data/under-the-hood/types";
import type { DiagramId } from "@/data/under-the-hood/diagram-meta";
import type { KnowledgeCategory } from "@/data/under-the-hood/categories";
import type { KnowledgeIntegrityIssue } from "@/data/under-the-hood/validate";
import type { MediaAsset } from "@/lib/cms/media";
import type { AdminSaveMode } from "@/lib/cms/articles";
import { deleteArticleFormAction, saveArticleAction } from "../../actions";

export interface EditorOption {
  slug: string;
  label: string;
}

export interface ArticleEditorProps {
  initialArticle: KnowledgeArticle;
  isBaseline: boolean;
  hasOverride: boolean;
  updatedAt: string;
  initialErrors: KnowledgeIntegrityIssue[];
  initialWarnings: KnowledgeIntegrityIssue[];
  mediaAssets: MediaAsset[];
  categories: KnowledgeCategory[];
  availableArticles: EditorOption[];
  availableVehicles: EditorOption[];
  diagrams: Array<{ id: string; title: string; shortTitle: string }>;
}

const BLOCK_TYPES: Array<{ type: ArticleBlock["type"]; label: string }> = [
  { type: "paragraph", label: "Paragraf" },
  { type: "heading", label: "Sub-judul (H2/H3)" },
  { type: "list", label: "Daftar" },
  { type: "image", label: "Gambar (media)" },
  { type: "diagram", label: "Diagram" },
  { type: "keyTakeaways", label: "Poin Kunci" },
  { type: "table", label: "Tabel" },
  { type: "formula", label: "Formula (KaTeX)" },
  { type: "steps", label: "Langkah" },
  { type: "analogy", label: "Analogi" },
  { type: "application", label: "Penerapan" },
  { type: "note", label: "Catatan" },
  { type: "glossary", label: "Glosarium" },
  { type: "relatedArticle", label: "Tautan Artikel Terkait" },
  { type: "relatedVehicle", label: "Tautan Kendaraan Terkait" },
];

const BLOCK_LABELS: Record<ArticleBlock["type"], string> = Object.fromEntries(
  BLOCK_TYPES.map((item) => [item.type, item.label]),
) as Record<ArticleBlock["type"], string>;

const STATUS_LABELS: Record<ArticleStatus, string> = {
  draft: "Draf",
  scheduled: "Terjadwal",
  published: "Terbit",
};

const REFERENCE_TYPES: ReferenceType[] = [
  "Book",
  "Technical Paper",
  "Manual",
  "Official Documentation",
  "Research",
  "Institutional Source",
  "Other",
];

const CONTENT_TYPES: ContentType[] = ["Engineering File", "Field Guide", "History File", "Culture Note"];
const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function toLocalDateTimeInput(iso?: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatDisplayDate(iso?: string): string {
  if (!iso) return "Not available";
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

function createBlock(type: ArticleBlock["type"]): ArticleBlock {
  switch (type) {
    case "paragraph":
      return { type: "paragraph", text: "" };
    case "heading":
      return { type: "heading", level: 2, text: "" };
    case "list":
      return { type: "list", ordered: false, items: [""] };
    case "image":
      return { type: "image", media: undefined, alt: "", caption: "" };
    case "diagram":
      return { type: "diagram", diagramId: "four-stroke-cycle", caption: "" };
    case "keyTakeaways":
      return { type: "keyTakeaways", items: [""] };
    case "formula":
      return {
        type: "formula",
        name: "",
        expression: "",
        variables: [{ symbol: "", meaning: "", unit: "" }],
        note: "",
      };
    case "table":
      return { type: "table", caption: "", columns: ["Kolom 1", "Kolom 2"], rows: [["", ""]], note: "" };
    case "steps":
      return { type: "steps", title: "", items: [{ title: "", text: "" }] };
    case "analogy":
      return { type: "analogy", title: "", analogy: "", mapping: "", limit: "" };
    case "application":
      return { type: "application", title: "", vehicleSlug: "", text: "", points: [""] };
    case "note":
      return { type: "note", variant: "note", title: "", text: "" };
    case "glossary":
      return { type: "glossary", items: [{ term: "", definition: "" }] };
    case "relatedArticle":
      return { type: "relatedArticle", slug: "", reason: "" };
    case "relatedVehicle":
      return { type: "relatedVehicle", slug: "", reason: "" };
  }
}

function moveItem<T>(items: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= items.length) return items;
  const copy = [...items];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
}

/* -------------------------------------------------------------------------- */
/* Small form primitives                                                      */
/* -------------------------------------------------------------------------- */

function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="admin-label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] leading-snug text-muted">{hint}</span>}
    </label>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  hint,
  mono = false,
  type = "text",
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  mono?: boolean;
  type?: string;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`admin-input ${mono ? "font-mono text-[12px]" : ""}`}
      />
    </Field>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  hint,
  mono = false,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  hint?: string;
  mono?: boolean;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea
        value={value}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`admin-input ${mono ? "font-mono text-[12px]" : ""}`}
      />
    </Field>
  );
}

function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
  hint,
  className = "",
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: Array<{ value: T; label: string }>;
  hint?: string;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <select value={value} onChange={(event) => onChange(event.target.value as T)} className="admin-input">
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

function ItemRowControls({
  index,
  total,
  onMove,
  onRemove,
}: {
  index: number;
  total: number;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}) {
  return (
    <span className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        aria-label="Naikkan"
        disabled={index === 0}
        onClick={() => onMove(-1)}
        className="admin-btn px-1.5 py-1 disabled:opacity-30"
      >
        <ArrowUp size={11} aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Turunkan"
        disabled={index === total - 1}
        onClick={() => onMove(1)}
        className="admin-btn px-1.5 py-1 disabled:opacity-30"
      >
        <ArrowDown size={11} aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Hapus baris"
        onClick={onRemove}
        className="admin-btn admin-btn-danger px-1.5 py-1"
      >
        <Trash2 size={11} aria-hidden />
      </button>
    </span>
  );
}

function ParagraphListEditor({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <span className="admin-label">{label}</span>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-2">
            <textarea
              value={item}
              rows={2}
              placeholder={placeholder}
              aria-label={`${label} ${index + 1}`}
              onChange={(event) => {
                const next = [...items];
                next[index] = event.target.value;
                onChange(next);
              }}
              className="admin-input"
            />
            <ItemRowControls
              index={index}
              total={items.length}
              onMove={(direction) => onChange(moveItem(items, index, direction))}
              onRemove={() => onChange(items.filter((_, i) => i !== index))}
            />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...items, ""])}
        className="admin-btn mt-2"
      >
        <Plus size={12} aria-hidden />
        Tambah paragraf
      </button>
    </div>
  );
}

function StringListEditor({
  label,
  items,
  onChange,
  addLabel = "Tambah item",
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  addLabel?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <span className="admin-label">{label}</span>
      <div className="space-y-1.5">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              value={item}
              placeholder={placeholder}
              aria-label={`${label} ${index + 1}`}
              onChange={(event) => {
                const next = [...items];
                next[index] = event.target.value;
                onChange(next);
              }}
              className="admin-input"
            />
            <ItemRowControls
              index={index}
              total={items.length}
              onMove={(direction) => onChange(moveItem(items, index, direction))}
              onRemove={() => onChange(items.filter((_, i) => i !== index))}
            />
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([...items, ""])} className="admin-btn mt-2">
        <Plus size={12} aria-hidden />
        {addLabel}
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Picker                                                                     */
/* -------------------------------------------------------------------------- */

type PickerTarget =
  | { kind: "hero" }
  | { kind: "block"; sectionIndex: number; blockIndex: number };

function MediaPickerModal({
  assets,
  onPick,
  onClose,
}: {
  assets: MediaAsset[];
  onPick: (asset: MediaAsset) => void;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pilih media"
      className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-ink/60 p-4 py-10"
    >
      <div className="w-full max-w-4xl border border-ink/30 bg-ivory">
        <div className="flex items-center justify-between gap-4 border-b border-ink/20 bg-ink px-4 py-3 text-ivory">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em]">
            Perpustakaan Media · Pilih berkas
          </p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center border border-ivory/40 text-ivory hover:bg-ivory hover:text-ink"
            aria-label="Tutup pemilih media"
          >
            <X size={14} aria-hidden />
          </button>
        </div>
        <div className="p-4">
          {assets.length === 0 ? (
            <p className="text-[13px] leading-relaxed text-ink/75">
              Perpustakaan media masih kosong. Buka{" "}
              <a href="/admin/media" target="_blank" className="underline decoration-red underline-offset-2">
                /admin/media
              </a>{" "}
              di tab lain untuk mengunggah gambar, lalu muat ulang halaman ini.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {assets.map((asset) => (
                <li key={asset.id}>
                  <button
                    type="button"
                    onClick={() => onPick(asset)}
                    className="group block w-full border border-ink/20 bg-paper text-left transition-colors hover:border-red"
                  >
                    <span
                      className="relative block w-full overflow-hidden bg-sand/25"
                      style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
                    >
                      <Image
                        src={`/media/${asset.key}`}
                        alt={asset.alt || asset.filename}
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                    </span>
                    <span className="block px-2 py-1.5">
                      <span className="block truncate font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink">
                        {asset.filename}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] text-muted">
                        {asset.width}×{asset.height}
                        {asset.alt ? " · ada alt" : " · alt belum diisi"}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Block editor                                                               */
/* -------------------------------------------------------------------------- */

function BlockEditor({
  block,
  onChange,
  onPickMedia,
  diagramOptions,
  articleOptions,
  vehicleOptions,
  mediaAssets,
}: {
  block: ArticleBlock;
  onChange: (next: ArticleBlock) => void;
  onPickMedia: () => void;
  diagramOptions: Array<{ value: string; label: string }>;
  articleOptions: EditorOption[];
  vehicleOptions: EditorOption[];
  mediaAssets: MediaAsset[];
}) {
  switch (block.type) {
    case "paragraph":
      return (
        <TextAreaField
          label="Teks paragraf"
          value={block.text}
          onChange={(text) => onChange({ ...block, text })}
          rows={4}
          hint="Mendukung **tebal**, *miring*, [[ref:id]], [[tex:...]], [[art:slug|label]], [[veh:slug|label]], dan [tautan](https://…)."
        />
      );
    case "heading":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[140px_1fr]">
          <SelectField
            label="Level"
            value={String(block.level) as "2" | "3"}
            onChange={(value) => onChange({ ...block, level: value === "3" ? 3 : 2 })}
            options={[
              { value: "2", label: "H2" },
              { value: "3", label: "H3" },
            ]}
          />
          <TextField label="Teks sub-judul" value={block.text} onChange={(text) => onChange({ ...block, text })} />
        </div>
      );
    case "list":
      return (
        <div className="space-y-3">
          <label className="inline-flex items-center gap-2 text-[12.5px] text-ink">
            <input
              type="checkbox"
              checked={Boolean(block.ordered)}
              onChange={(event) => onChange({ ...block, ordered: event.target.checked })}
            />
            Daftar bernomor (ordered)
          </label>
          <StringListEditor
            label="Item daftar"
            items={block.items}
            onChange={(items) => onChange({ ...block, items })}
            addLabel="Tambah item"
          />
        </div>
      );
    case "image": {
      const linkedAsset = block.media
        ? mediaAssets.find((asset) => `/media/${asset.key}` === block.media?.src)
        : undefined;
      return (
        <div className="space-y-3">
          {block.media ? (
            <div className="flex flex-wrap items-start gap-4 border border-ink/20 bg-paper p-3">
              <span className="relative block h-24 w-36 shrink-0 overflow-hidden bg-sand/25">
                <Image
                  src={block.media.src}
                  alt={block.alt || "Pratinjau media"}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0 flex-1 text-[12px] leading-relaxed text-ink/75">
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                  Media terpasang · {block.media.width}×{block.media.height}
                </span>
                <span className="mt-1 block break-all font-mono text-[11px]">{block.media.src}</span>
                {linkedAsset && (
                  <span className="mt-1 block font-mono text-[10px] text-muted">
                    Alt perpustakaan: {linkedAsset.alt || "(belum diisi)"}
                  </span>
                )}
              </span>
              <button type="button" onClick={onPickMedia} className="admin-btn">
                <ImagePlus size={12} aria-hidden />
                Ganti media
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 border border-dashed border-ink/30 bg-paper/60 px-3 py-3">
              <button type="button" onClick={onPickMedia} className="admin-btn admin-btn-primary">
                <ImagePlus size={12} aria-hidden />
                Pilih media
              </button>
              {block.photo ? (
                <span className="text-[12px] text-ink/70">
                  Foto arsip terpasang: <span className="font-mono">{block.photo.vehicleSlug}</span> ·{" "}
                  {block.photo.photo === "hero" ? "hero" : `galeri #${block.photo.index}`}. Memilih media
                  akan menggantinya untuk artikel ini.
                </span>
              ) : (
                <span className="text-[12px] text-muted">Belum ada media terpasang.</span>
              )}
            </div>
          )}
          <TextAreaField
            label="Alt text (wajib untuk aksesibilitas)"
            value={block.alt}
            onChange={(alt) => onChange({ ...block, alt })}
            rows={2}
            placeholder="Jelaskan isi gambar secara ringkas dan faktual."
          />
          <TextAreaField
            label="Caption (opsional)"
            value={block.caption ?? ""}
            onChange={(caption) => onChange({ ...block, caption })}
            rows={2}
          />
        </div>
      );
    }
    case "diagram":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <SelectField
            label="Diagram"
            value={block.diagramId}
            onChange={(diagramId) => onChange({ ...block, diagramId: diagramId as DiagramId })}
            options={diagramOptions}
          />
          <TextField
            label="Caption tambahan (opsional)"
            value={block.caption ?? ""}
            onChange={(caption) => onChange({ ...block, caption })}
          />
        </div>
      );
    case "keyTakeaways":
      return (
        <StringListEditor
          label="Poin kunci"
          items={block.items}
          onChange={(items) => onChange({ ...block, items })}
          addLabel="Tambah poin"
        />
      );
    case "table":
      return (
        <div className="space-y-3">
          <TextField label="Caption tabel" value={block.caption ?? ""} onChange={(caption) => onChange({ ...block, caption })} />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-[12px]">
              <thead>
                <tr>
                  {block.columns.map((column, columnIndex) => (
                    <th key={columnIndex} className="border border-ink/20 bg-paper p-1.5 text-left align-top">
                      <input
                        value={column}
                        aria-label={`Nama kolom ${columnIndex + 1}`}
                        placeholder={`Kolom ${columnIndex + 1}`}
                        onChange={(event) => {
                          const columns = [...block.columns];
                          columns[columnIndex] = event.target.value;
                          onChange({ ...block, columns });
                        }}
                        className="admin-input"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const columns = block.columns.filter((_, i) => i !== columnIndex);
                          const rows = block.rows.map((row) => row.filter((_, i) => i !== columnIndex));
                          onChange({ ...block, columns, rows });
                        }}
                        className="admin-btn admin-btn-danger mt-1 px-1.5 py-0.5"
                      >
                        Hapus kolom
                      </button>
                    </th>
                  ))}
                  <th className="w-24 border border-ink/20 bg-paper p-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...block,
                          columns: [...block.columns, `Kolom ${block.columns.length + 1}`],
                          rows: block.rows.map((row) => [...row, ""]),
                        })
                      }
                      className="admin-btn px-2 py-1"
                    >
                      <Plus size={11} aria-hidden />
                      Kolom
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {block.columns.map((_, columnIndex) => (
                      <td key={columnIndex} className="border border-ink/20 p-1.5 align-top">
                        <input
                          value={row[columnIndex] ?? ""}
                          aria-label={`Baris ${rowIndex + 1}, kolom ${columnIndex + 1}`}
                          onChange={(event) => {
                            const rows = block.rows.map((r, ri) =>
                              ri === rowIndex
                                ? block.columns.map((_, ci) => (ci === columnIndex ? event.target.value : (r[ci] ?? "")))
                                : r,
                            );
                            onChange({ ...block, rows });
                          }}
                          className="admin-input"
                        />
                      </td>
                    ))}
                    <td className="border border-ink/20 p-1.5 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          onChange({ ...block, rows: block.rows.filter((_, i) => i !== rowIndex) })
                        }
                        className="admin-btn admin-btn-danger px-1.5 py-1"
                        aria-label={`Hapus baris ${rowIndex + 1}`}
                      >
                        <Trash2 size={11} aria-hidden />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({ ...block, rows: [...block.rows, block.columns.map(() => "")] })
            }
            className="admin-btn"
          >
            <Plus size={12} aria-hidden />
            Tambah baris
          </button>
          <TextAreaField label="Catatan tabel (opsional)" value={block.note ?? ""} onChange={(note) => onChange({ ...block, note })} rows={2} />
        </div>
      );
    case "formula":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextField label="Nama formula" value={block.name} onChange={(name) => onChange({ ...block, name })} />
            <TextField
              label="Ekspresi LaTeX"
              value={block.expression}
              onChange={(expression) => onChange({ ...block, expression })}
              mono
              placeholder="P = \\tau \\omega"
            />
          </div>
          <div>
            <span className="admin-label">Variabel</span>
            <div className="space-y-2">
              {block.variables.map((variable, variableIndex) => (
                <div key={variableIndex} className="flex flex-wrap items-center gap-2">
                  <input
                    value={variable.symbol}
                    placeholder="Simbol (LaTeX)"
                    aria-label={`Simbol variabel ${variableIndex + 1}`}
                    onChange={(event) => {
                      const variables = block.variables.map((v, i) =>
                        i === variableIndex ? { ...v, symbol: event.target.value } : v,
                      );
                      onChange({ ...block, variables });
                    }}
                    className="admin-input w-28 font-mono"
                  />
                  <input
                    value={variable.meaning}
                    placeholder="Makna"
                    aria-label={`Makna variabel ${variableIndex + 1}`}
                    onChange={(event) => {
                      const variables = block.variables.map((v, i) =>
                        i === variableIndex ? { ...v, meaning: event.target.value } : v,
                      );
                      onChange({ ...block, variables });
                    }}
                    className="admin-input min-w-40 flex-1"
                  />
                  <input
                    value={variable.unit ?? ""}
                    placeholder="Satuan"
                    aria-label={`Satuan variabel ${variableIndex + 1}`}
                    onChange={(event) => {
                      const variables = block.variables.map((v, i) =>
                        i === variableIndex ? { ...v, unit: event.target.value } : v,
                      );
                      onChange({ ...block, variables });
                    }}
                    className="admin-input w-28"
                  />
                  <button
                    type="button"
                    aria-label="Hapus variabel"
                    onClick={() =>
                      onChange({ ...block, variables: block.variables.filter((_, i) => i !== variableIndex) })
                    }
                    className="admin-btn admin-btn-danger px-1.5 py-1"
                  >
                    <Trash2 size={11} aria-hidden />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({ ...block, variables: [...block.variables, { symbol: "", meaning: "", unit: "" }] })
              }
              className="admin-btn mt-2"
            >
              <Plus size={12} aria-hidden />
              Tambah variabel
            </button>
          </div>
          <TextAreaField label="Catatan formula (opsional)" value={block.note ?? ""} onChange={(note) => onChange({ ...block, note })} rows={2} />
        </div>
      );
    case "steps":
      return (
        <div className="space-y-3">
          <TextField label="Judul langkah (opsional)" value={block.title ?? ""} onChange={(title) => onChange({ ...block, title })} />
          <div className="space-y-2">
            {block.items.map((item, itemIndex) => (
              <div key={itemIndex} className="flex items-start gap-2 border border-ink/15 bg-paper/60 p-2.5">
                <div className="min-w-0 flex-1 space-y-2">
                  <input
                    value={item.title}
                    placeholder="Judul langkah"
                    aria-label={`Judul langkah ${itemIndex + 1}`}
                    onChange={(event) => {
                      const items = block.items.map((entry, i) =>
                        i === itemIndex ? { ...entry, title: event.target.value } : entry,
                      );
                      onChange({ ...block, items });
                    }}
                    className="admin-input"
                  />
                  <textarea
                    value={item.text}
                    rows={2}
                    placeholder="Penjelasan langkah"
                    aria-label={`Teks langkah ${itemIndex + 1}`}
                    onChange={(event) => {
                      const items = block.items.map((entry, i) =>
                        i === itemIndex ? { ...entry, text: event.target.value } : entry,
                      );
                      onChange({ ...block, items });
                    }}
                    className="admin-input"
                  />
                </div>
                <ItemRowControls
                  index={itemIndex}
                  total={block.items.length}
                  onMove={(direction) => onChange({ ...block, items: moveItem(block.items, itemIndex, direction) })}
                  onRemove={() => onChange({ ...block, items: block.items.filter((_, i) => i !== itemIndex) })}
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onChange({ ...block, items: [...block.items, { title: "", text: "" }] })}
            className="admin-btn"
          >
            <Plus size={12} aria-hidden />
            Tambah langkah
          </button>
        </div>
      );
    case "analogy":
      return (
        <div className="space-y-3">
          <TextField label="Judul analogi" value={block.title} onChange={(title) => onChange({ ...block, title })} />
          <TextAreaField label="Analogi" value={block.analogy} onChange={(analogy) => onChange({ ...block, analogy })} rows={2} />
          <TextAreaField label="Pemetaan ke konsep teknis" value={block.mapping} onChange={(mapping) => onChange({ ...block, mapping })} rows={2} />
          <TextAreaField
            label="Batas analogi (wajib)"
            value={block.limit}
            onChange={(limit) => onChange({ ...block, limit })}
            rows={2}
            hint="Jelaskan di mana analogi ini tidak lagi akurat."
          />
        </div>
      );
    case "application":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextField label="Judul penerapan" value={block.title} onChange={(title) => onChange({ ...block, title })} />
            <SelectField
              label="Kendaraan arsip (opsional)"
              value={block.vehicleSlug ?? ""}
              onChange={(vehicleSlug) => onChange({ ...block, vehicleSlug })}
              options={[{ value: "", label: "— tidak ditautkan —" }, ...vehicleOptions.map((v) => ({ value: v.slug, label: v.label }))]}
            />
          </div>
          <TextAreaField label="Teks penerapan" value={block.text} onChange={(text) => onChange({ ...block, text })} rows={3} />
          <StringListEditor
            label="Poin tambahan (opsional)"
            items={block.points ?? []}
            onChange={(points) => onChange({ ...block, points })}
          />
        </div>
      );
    case "note":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[190px_1fr]">
            <SelectField
              label="Varian catatan"
              value={block.variant ?? "note"}
              onChange={(variant) =>
                onChange({ ...block, variant: variant as "note" | "limitation" | "important" | "interpretation" })
              }
              options={[
                { value: "note", label: "Catatan" },
                { value: "limitation", label: "Keterbatasan" },
                { value: "important", label: "Penting" },
                { value: "interpretation", label: "Interpretasi editorial" },
              ]}
            />
            <TextField label="Judul catatan" value={block.title} onChange={(title) => onChange({ ...block, title })} />
          </div>
          <TextAreaField label="Isi catatan" value={block.text} onChange={(text) => onChange({ ...block, text })} rows={3} />
        </div>
      );
    case "glossary":
      return (
        <div className="space-y-2">
          <span className="admin-label">Glosarium</span>
          {block.items.map((item, itemIndex) => (
            <div key={itemIndex} className="flex items-start gap-2">
              <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-[1fr_2fr]">
                <input
                  value={item.term}
                  placeholder="Istilah"
                  aria-label={`Istilah ${itemIndex + 1}`}
                  onChange={(event) => {
                    const items = block.items.map((entry, i) =>
                      i === itemIndex ? { ...entry, term: event.target.value } : entry,
                    );
                    onChange({ ...block, items });
                  }}
                  className="admin-input"
                />
                <input
                  value={item.definition}
                  placeholder="Definisi"
                  aria-label={`Definisi ${itemIndex + 1}`}
                  onChange={(event) => {
                    const items = block.items.map((entry, i) =>
                      i === itemIndex ? { ...entry, definition: event.target.value } : entry,
                    );
                    onChange({ ...block, items });
                  }}
                  className="admin-input"
                />
              </div>
              <ItemRowControls
                index={itemIndex}
                total={block.items.length}
                onMove={(direction) => onChange({ ...block, items: moveItem(block.items, itemIndex, direction) })}
                onRemove={() => onChange({ ...block, items: block.items.filter((_, i) => i !== itemIndex) })}
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => onChange({ ...block, items: [...block.items, { term: "", definition: "" }] })}
            className="admin-btn"
          >
            <Plus size={12} aria-hidden />
            Tambah istilah
          </button>
        </div>
      );
    case "relatedArticle":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Slug artikel terkait">
            <input
              list="available-article-slugs"
              value={block.slug}
              onChange={(event) => onChange({ ...block, slug: slugify(event.target.value) || event.target.value })}
              className="admin-input font-mono text-[12px]"
              placeholder="slug-artikel"
            />
          </Field>
          <TextField label="Alasan keterkaitan" value={block.reason} onChange={(reason) => onChange({ ...block, reason })} />
          <datalist id="available-article-slugs">
            {articleOptions.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.label}
              </option>
            ))}
          </datalist>
        </div>
      );
    case "relatedVehicle":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Slug kendaraan">
            <select
              value={block.slug}
              onChange={(event) => onChange({ ...block, slug: event.target.value })}
              className="admin-input"
            >
              <option value="">— pilih kendaraan —</option>
              {vehicleOptions.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
          <TextField label="Alasan keterkaitan" value={block.reason} onChange={(reason) => onChange({ ...block, reason })} />
        </div>
      );
  }
}

/* -------------------------------------------------------------------------- */
/* Main editor                                                                */
/* -------------------------------------------------------------------------- */

export function ArticleEditor({
  initialArticle,
  isBaseline,
  hasOverride,
  updatedAt,
  initialErrors,
  initialWarnings,
  mediaAssets,
  categories,
  availableArticles,
  availableVehicles,
  diagrams,
}: ArticleEditorProps) {
  const [article, setArticle] = useState<KnowledgeArticle>(initialArticle);
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState<AdminSaveMode | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [validation, setValidation] = useState({ errors: initialErrors, warnings: initialWarnings });
  const [pickerTarget, setPickerTarget] = useState<PickerTarget | null>(null);
  const [blockTypeToAdd, setBlockTypeToAdd] = useState<Record<number, ArticleBlock["type"]>>({});

  const diagramOptions = useMemo(
    () => diagrams.map((diagram) => ({ value: diagram.id, label: `${diagram.id} — ${diagram.shortTitle}` })),
    [diagrams],
  );

  function update(patch: Partial<KnowledgeArticle>) {
    setArticle((current) => ({ ...current, ...patch }));
    setDirty(true);
  }

  function updateSection(index: number, patch: Partial<KnowledgeArticle["sections"][number]>) {
    setArticle((current) => ({
      ...current,
      sections: current.sections.map((section, i) => (i === index ? { ...section, ...patch } : section)),
    }));
    setDirty(true);
  }

  function updateBlock(sectionIndex: number, blockIndex: number, next: ArticleBlock) {
    setArticle((current) => ({
      ...current,
      sections: current.sections.map((section, si) =>
        si !== sectionIndex
          ? section
          : { ...section, content: section.content.map((block, bi) => (bi === blockIndex ? next : block)) },
      ),
    }));
    setDirty(true);
  }

  function applyPickedMedia(asset: MediaAsset) {
    const target = pickerTarget;
    setPickerTarget(null);
    if (!target) return;
    if (target.kind === "hero") {
      update({
        hero: {
          kind: "media",
          mediaId: asset.id,
          src: `/media/${asset.key}`,
          width: asset.width,
          height: asset.height,
          alt: asset.alt || asset.filename,
          caption: asset.caption,
          credit: asset.credit,
        },
      });
      return;
    }
    setArticle((current) => ({
      ...current,
      sections: current.sections.map((section, si) => {
        if (si !== target.sectionIndex) return section;
        return {
          ...section,
          content: section.content.map((block, bi) => {
            if (bi !== target.blockIndex || block.type !== "image") return block;
            return {
              ...block,
              photo: undefined,
              media: {
                id: asset.id,
                src: `/media/${asset.key}`,
                width: asset.width,
                height: asset.height,
                credit: asset.credit,
              },
              alt: block.alt || asset.alt || asset.filename,
              caption: block.caption ?? asset.caption ?? "",
            };
          }),
        };
      }),
    }));
    setDirty(true);
  }

  async function save(mode: AdminSaveMode) {
    if (mode === "draft" && article.status === "published") {
      const confirmed = window.confirm(
        "Menyimpan sebagai draf akan menarik artikel ini dari arsip publik. Lanjutkan?",
      );
      if (!confirmed) return;
    }
    if (mode === "publish" && article.status === "draft" && article.publishedAt) {
      // publish uses the existing publishedAt date when it is valid
    }
    if (mode === "schedule" && !article.scheduledAt) {
      setMessage({ kind: "error", text: "Isi tanggal & jam terbit terlebih dahulu di panel Jadwal." });
      return;
    }
    setPending(mode);
    setMessage(null);
    try {
      const result = await saveArticleAction(article, mode);
      if (result.validation) setValidation(result.validation);
      if (!result.ok) {
        setMessage({ kind: "error", text: result.error ?? "Gagal menyimpan artikel." });
        return;
      }
      if (result.article) setArticle(result.article);
      setDirty(false);
      const text =
        mode === "publish"
          ? "Artikel diterbitkan dan langsung tampil di arsip publik."
          : mode === "schedule"
            ? "Artikel dijadwalkan. Ia akan tampil otomatis saat waktunya tiba."
            : mode === "draft"
              ? "Draf tersimpan."
              : "Perubahan tersimpan.";
      setMessage({ kind: "ok", text });
    } catch (error) {
      setMessage({
        kind: "error",
        text: error instanceof Error ? error.message : "Terjadi kesalahan saat menyimpan.",
      });
    } finally {
      setPending(null);
    }
  }

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: `${category.code} · ${category.label}`,
  }));
  const articleOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const option of availableArticles) map.set(option.slug, option.label);
    map.set(article.slug, `${article.id} · ${article.title || "(judul ini)"}`);
    return [...map.entries()].map(([slug, label]) => ({ slug, label }));
  }, [availableArticles, article.id, article.slug, article.title]);

  const readHref = article.status === "published" ? `/under-the-hood/${article.slug}` : null;
  const hero = article.hero;
  const mediaHero = hero?.kind === "media" ? hero : null;
  const diagramHero = hero?.kind === "diagram" ? hero : null;
  const photoHero = hero?.kind === "photo" ? hero : null;

  const actionBar = (
    <section className="admin-card px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-red">{article.id}</span>
            <span className="border border-ink/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
              {STATUS_LABELS[article.status]}
            </span>
            {article.scheduledAt && article.status === "scheduled" && (
              <span className="font-mono text-[10px] text-red">{formatDisplayDate(article.scheduledAt)}</span>
            )}
            {dirty && (
              <span className="border border-red/40 bg-red/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-red">
                belum disimpan
              </span>
            )}
          </div>
          <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
            Terakhir tersimpan {formatDisplayDate(updatedAt)}
            {isBaseline
              ? hasOverride
                ? " · suntingan CMS atas arsip dasar"
                : " · arsip dasar (belum disunting)"
              : " · artikel CMS"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/articles" className="admin-btn">
            <ArrowLeft size={13} aria-hidden />
            Daftar
          </Link>
          <Link href={`/admin/articles/${article.id}/preview`} target="_blank" className="admin-btn">
            <Eye size={13} aria-hidden />
            Pratinjau
          </Link>
          {readHref && (
            <Link href={readHref} target="_blank" className="admin-btn">
              <ExternalLink size={13} aria-hidden />
              Lihat publik
            </Link>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/15 pt-4">
        <button
          type="button"
          disabled={pending !== null}
          onClick={() => save("keep")}
          className="admin-btn admin-btn-primary"
        >
          <Save size={13} aria-hidden />
          {pending === "keep" ? "Menyimpan…" : "Simpan perubahan"}
        </button>
        <button
          type="button"
          disabled={pending !== null}
          onClick={() => save("publish")}
          className="admin-btn admin-btn-red"
        >
          <Send size={13} aria-hidden />
          {pending === "publish" ? "Menerbitkan…" : article.status === "published" ? "Terbitkan ulang" : "Terbitkan sekarang"}
        </button>
        <button
          type="button"
          disabled={pending !== null}
          onClick={() => save("draft")}
          className="admin-btn"
        >
          {pending === "draft" ? "Menyimpan…" : "Simpan sebagai draf"}
        </button>
        <span className="mx-1 hidden h-6 w-px bg-ink/20 sm:block" />
        <label className="flex items-center gap-2">
          <span className="admin-label mb-0">Jadwal terbit</span>
          <input
            type="datetime-local"
            value={toLocalDateTimeInput(article.scheduledAt)}
            onChange={(event) => {
              const raw = event.target.value;
              update({ scheduledAt: raw ? new Date(raw).toISOString() : undefined });
            }}
            className="admin-input w-[200px] py-1.5 font-mono text-[11px]"
            aria-label="Tanggal dan jam jadwal terbit"
          />
        </label>
        <button
          type="button"
          disabled={pending !== null || !article.scheduledAt}
          onClick={() => save("schedule")}
          className="admin-btn"
        >
          {pending === "schedule" ? "Menjadwalkan…" : "Jadwalkan"}
        </button>
      </div>

      {message && (
        <p
          role="status"
          className={`mt-3 flex items-start gap-2 border px-3 py-2.5 text-[13px] leading-relaxed ${
            message.kind === "ok"
              ? "border-ink/25 bg-paper text-ink"
              : "border-red/40 bg-red/10 text-red"
          }`}
        >
          {message.kind === "ok" ? (
            <CheckCircle2 size={15} className="mt-0.5 shrink-0" aria-hidden />
          ) : (
            <TriangleAlert size={15} className="mt-0.5 shrink-0" aria-hidden />
          )}
          {message.text}
        </p>
      )}
    </section>
  );

  return (
    <div className="space-y-5 pb-16">
      {actionBar}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-9">
          {/* Metadata */}
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ink">
              Identitas Berkas
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField label="Judul" value={article.title} onChange={(title) => update({ title })} className="sm:col-span-2" />
              <TextField label="Subtitle" value={article.subtitle} onChange={(subtitle) => update({ subtitle })} className="sm:col-span-2" />
              <TextAreaField
                label="Excerpt / ringkasan"
                value={article.excerpt}
                onChange={(excerpt) => update({ excerpt })}
                rows={3}
                className="sm:col-span-2"
              />
              <Field label="Slug URL" hint={`Akan tampil di /under-the-hood/${article.slug || "…"}`}>
                <div className="flex gap-2">
                  <input
                    value={article.slug}
                    onChange={(event) => update({ slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                    className="admin-input font-mono text-[12px]"
                  />
                  <button
                    type="button"
                    className="admin-btn shrink-0"
                    title="Buat slug dari judul"
                    onClick={() => update({ slug: slugify(article.title) })}
                  >
                    <Copy size={12} aria-hidden />
                    Dari judul
                  </button>
                </div>
              </Field>
              <SelectField
                label="Kategori"
                value={article.category}
                onChange={(category) => update({ category: category as KnowledgeCategoryId })}
                options={categoryOptions}
              />
              <TextField label="Subkategori" value={article.subcategory} onChange={(subcategory) => update({ subcategory })} />
              <SelectField
                label="Tingkat kesulitan"
                value={article.difficulty}
                onChange={(difficulty) => update({ difficulty: difficulty as Difficulty })}
                options={DIFFICULTIES.map((value) => ({ value, label: value }))}
              />
              <SelectField
                label="Jenis konten"
                value={article.contentType}
                onChange={(contentType) => update({ contentType: contentType as ContentType })}
                options={CONTENT_TYPES.map((value) => ({ value, label: value }))}
              />
              <TextField label="Penulis / kurator" value={article.author ?? ""} onChange={(author) => update({ author })} />
              <TextField
                label="Tanggal terbit (YYYY-MM-DD)"
                value={article.publishedAt ?? ""}
                onChange={(publishedAt) => update({ publishedAt })}
                mono
                placeholder="2026-12-30"
              />
              <TextField
                label="Urutan arsip"
                type="number"
                value={String(article.order)}
                onChange={(order) => update({ order: Number(order) || 0 })}
              />
              <TextField label="ID arsip" value={article.id} onChange={() => undefined} hint="ID tidak dapat diubah setelah dibuat." />
              <label className="flex items-center gap-2 self-end pb-2 text-[13px] text-ink">
                <input
                  type="checkbox"
                  checked={Boolean(article.featured)}
                  onChange={(event) => update({ featured: event.target.checked })}
                />
                Jadikan berkas unggulan (sorotan editorial)
              </label>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-ink/15 pt-4 sm:grid-cols-2">
              <div>
                <StringListEditor
                  label="Tag topik"
                  items={article.tags}
                  onChange={(tags) => update({ tags })}
                  addLabel="Tambah tag"
                  placeholder="mis. aerodinamika"
                />
              </div>
              <div>
                <StringListEditor
                  label="Istilah pencarian tambahan"
                  items={article.searchTerms}
                  onChange={(searchTerms) => update({ searchTerms })}
                  addLabel="Tambah istilah"
                  placeholder="mis. downforce"
                />
              </div>
            </div>
          </section>

          {/* Hero */}
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ink">
              Visual Utama (Hero)
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(
                [
                  { kind: "none", label: "Tanpa hero" },
                  { kind: "media", label: "Media editorial" },
                  { kind: "diagram", label: "Diagram" },
                  { kind: "photo", label: "Foto arsip" },
                ] as const
              ).map((option) => {
                const active = option.kind === "none" ? !article.hero : article.hero?.kind === option.kind;
                return (
                  <button
                    key={option.kind}
                    type="button"
                    onClick={() => {
                      if (option.kind === "none") update({ hero: undefined });
                      else if (option.kind === "media") {
                        if (article.hero?.kind !== "media") setPickerTarget({ kind: "hero" });
                      } else if (option.kind === "diagram") {
                        update({ hero: { kind: "diagram", diagramId: diagrams[0]?.id as DiagramId, caption: "" } });
                      } else {
                        update({
                          hero: {
                            kind: "photo",
                            vehicleSlug: availableVehicles[0]?.slug ?? "",
                            photo: "hero",
                            alt: "",
                            caption: "",
                          },
                        });
                      }
                    }}
                    className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      active ? "border-ink bg-ink text-ivory" : "border-ink/25 text-ink/70 hover:border-ink"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              {!hero && (
                <p className="text-[13px] leading-relaxed text-muted">
                  Tanpa hero, artikel memakai pelat tipografis. Pilih salah satu jenis visual di atas.
                </p>
              )}
              {mediaHero && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start gap-4 border border-ink/20 bg-paper p-3">
                    <span
                      className="relative block h-28 w-44 shrink-0 overflow-hidden bg-sand/25"
                      style={{ aspectRatio: `${mediaHero.width} / ${mediaHero.height}` }}
                    >
                      <Image
                        src={mediaHero.src}
                        alt={mediaHero.alt || "Pratinjau hero"}
                        fill
                        sizes="176px"
                        className="object-cover"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                        Media hero · {mediaHero.width}×{mediaHero.height}
                      </p>
                      <p className="mt-1 break-all font-mono text-[11px] text-ink/75">{mediaHero.src}</p>
                      <button type="button" onClick={() => setPickerTarget({ kind: "hero" })} className="admin-btn mt-3">
                        <ImagePlus size={12} aria-hidden />
                        Ganti media
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <TextField label="Alt text (wajib)" value={mediaHero.alt} onChange={(alt) => update({ hero: { ...mediaHero, alt } })} className="sm:col-span-3" />
                    <TextField label="Caption" value={mediaHero.caption ?? ""} onChange={(caption) => update({ hero: { ...mediaHero, caption } })} className="sm:col-span-2" />
                    <TextField label="Kredit" value={mediaHero.credit ?? ""} onChange={(credit) => update({ hero: { ...mediaHero, credit } })} />
                  </div>
                </div>
              )}
              {diagramHero && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <SelectField
                    label="Diagram hero"
                    value={diagramHero.diagramId}
                    onChange={(diagramId) => update({ hero: { ...diagramHero, diagramId: diagramId as DiagramId } })}
                    options={diagramOptions}
                  />
                  <TextField label="Caption tambahan" value={diagramHero.caption ?? ""} onChange={(caption) => update({ hero: { ...diagramHero, caption } })} />
                </div>
              )}
              {photoHero && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <SelectField
                    label="Kendaraan arsip"
                    value={photoHero.vehicleSlug}
                    onChange={(vehicleSlug) => update({ hero: { ...photoHero, vehicleSlug } })}
                    options={availableVehicles.map((v) => ({ value: v.slug, label: v.label }))}
                  />
                  <Field label="Jenis foto arsip">
                    <div className="flex gap-2">
                      <select
                        value={photoHero.photo === "hero" ? "hero" : "gallery"}
                        onChange={(event) =>
                          update({
                            hero: {
                              ...photoHero,
                              photo: event.target.value === "hero" ? "hero" : { gallery: 0 },
                            },
                          })
                        }
                        className="admin-input"
                      >
                        <option value="hero">Hero kendaraan</option>
                        <option value="gallery">Galeri kendaraan</option>
                      </select>
                      {photoHero.photo !== "hero" && (
                        <input
                          type="number"
                          min={0}
                          value={photoHero.photo.gallery}
                          aria-label="Indeks galeri"
                          onChange={(event) =>
                            update({
                              hero: { ...photoHero, photo: { gallery: Math.max(0, Number(event.target.value) || 0) } },
                            })
                          }
                          className="admin-input w-24"
                        />
                      )}
                    </div>
                  </Field>
                  <TextField label="Alt text (opsional)" value={photoHero.alt ?? ""} onChange={(alt) => update({ hero: { ...photoHero, alt } })} />
                  <TextField label="Caption (opsional)" value={photoHero.caption ?? ""} onChange={(caption) => update({ hero: { ...photoHero, caption } })} />
                </div>
              )}
            </div>
          </section>

          {/* Intro */}
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ink">
              Pembuka
            </h2>
            <div className="mt-4">
              <ParagraphListEditor
                label="Paragraf pembuka"
                items={article.intro}
                onChange={(intro) => update({ intro })}
                placeholder="Paragraf pembuka artikel…"
              />
            </div>
          </section>

          {/* Sections */}
          {article.sections.map((section, sectionIndex) => (
            <section key={sectionIndex} className="admin-card p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ink">
                  Bagian {String(sectionIndex + 1).padStart(2, "0")}
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={sectionIndex === 0}
                    aria-label="Naikkan bagian"
                    onClick={() => update({ sections: moveItem(article.sections, sectionIndex, -1) })}
                    className="admin-btn px-2 py-1 disabled:opacity-30"
                  >
                    <ArrowUp size={12} aria-hidden />
                  </button>
                  <button
                    type="button"
                    disabled={sectionIndex === article.sections.length - 1}
                    aria-label="Turunkan bagian"
                    onClick={() => update({ sections: moveItem(article.sections, sectionIndex, 1) })}
                    className="admin-btn px-2 py-1 disabled:opacity-30"
                  >
                    <ArrowDown size={12} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Hapus bagian "${section.heading || sectionIndex + 1}" beserta ${section.content.length} blok?`)) {
                        update({ sections: article.sections.filter((_, i) => i !== sectionIndex) });
                      }
                    }}
                    className="admin-btn admin-btn-danger px-2 py-1"
                  >
                    <Trash2 size={12} aria-hidden />
                    Hapus bagian
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Anchor ID" hint="huruf kecil, angka, tanda hubung; unik di artikel ini">
                  <div className="flex gap-2">
                    <input
                      value={section.id}
                      onChange={(event) => updateSection(sectionIndex, { id: event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                      className="admin-input font-mono text-[12px]"
                    />
                    <button
                      type="button"
                      className="admin-btn shrink-0"
                      onClick={() => updateSection(sectionIndex, { id: slugify(section.heading) || `bagian-${sectionIndex + 1}` })}
                    >
                      Dari judul
                    </button>
                  </div>
                </Field>
                <TextField
                  label="Kicker"
                  value={section.kicker}
                  onChange={(kicker) => updateSection(sectionIndex, { kicker })}
                  hint="Format editorial, mis. THE CONCEPT / Konsep Dasar"
                />
                <TextField
                  label="Judul bagian"
                  value={section.heading}
                  onChange={(heading) => updateSection(sectionIndex, { heading })}
                  className="sm:col-span-2"
                />
              </div>

              <div className="mt-5 space-y-3">
                {section.content.map((block, blockIndex) => (
                  <div key={blockIndex} className="border border-ink/20 bg-paper/70 p-3 sm:p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/75">
                        <span className="text-red">{String(blockIndex + 1).padStart(2, "0")}</span> ·{" "}
                        {BLOCK_LABELS[block.type]}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={blockIndex === 0}
                          aria-label="Naikkan blok"
                          onClick={() =>
                            updateSection(sectionIndex, { content: moveItem(section.content, blockIndex, -1) })
                          }
                          className="admin-btn px-2 py-1 disabled:opacity-30"
                        >
                          <ArrowUp size={11} aria-hidden />
                        </button>
                        <button
                          type="button"
                          disabled={blockIndex === section.content.length - 1}
                          aria-label="Turunkan blok"
                          onClick={() =>
                            updateSection(sectionIndex, { content: moveItem(section.content, blockIndex, 1) })
                          }
                          className="admin-btn px-2 py-1 disabled:opacity-30"
                        >
                          <ArrowDown size={11} aria-hidden />
                        </button>
                        <button
                          type="button"
                          aria-label="Duplikat blok"
                          onClick={() =>
                            updateSection(sectionIndex, {
                              content: [
                                ...section.content.slice(0, blockIndex + 1),
                                structuredClone(block),
                                ...section.content.slice(blockIndex + 1),
                              ],
                            })
                          }
                          className="admin-btn px-2 py-1"
                        >
                          <Copy size={11} aria-hidden />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSection(sectionIndex, {
                              content: section.content.filter((_, i) => i !== blockIndex),
                            })
                          }
                          className="admin-btn admin-btn-danger px-2 py-1"
                        >
                          <Trash2 size={11} aria-hidden />
                          Hapus
                        </button>
                      </div>
                    </div>

                    <BlockEditor
                      block={block}
                      onChange={(next) => updateBlock(sectionIndex, blockIndex, next)}
                      onPickMedia={() => setPickerTarget({ kind: "block", sectionIndex, blockIndex })}
                      diagramOptions={diagramOptions}
                      articleOptions={articleOptions}
                      vehicleOptions={availableVehicles}
                      mediaAssets={mediaAssets}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/15 pt-4">
                <select
                  value={blockTypeToAdd[sectionIndex] ?? "paragraph"}
                  onChange={(event) =>
                    setBlockTypeToAdd((current) => ({
                      ...current,
                      [sectionIndex]: event.target.value as ArticleBlock["type"],
                    }))
                  }
                  className="admin-input w-64"
                  aria-label={`Jenis blok baru untuk bagian ${sectionIndex + 1}`}
                >
                  {BLOCK_TYPES.map((item) => (
                    <option key={item.type} value={item.type}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    updateSection(sectionIndex, {
                      content: [...section.content, createBlock(blockTypeToAdd[sectionIndex] ?? "paragraph")],
                    })
                  }
                  className="admin-btn admin-btn-primary"
                >
                  <Plus size={13} aria-hidden />
                  Tambah blok
                </button>
              </div>
            </section>
          ))}

          <div>
            <button
              type="button"
              onClick={() => {
                const nextNumber = article.sections.length + 1;
                update({
                  sections: [
                    ...article.sections,
                    {
                      id: `bagian-${nextNumber}`,
                      kicker: `BAGIAN ${String(nextNumber).padStart(2, "0")} / Bagian ${nextNumber}`,
                      heading: "",
                      content: [{ type: "paragraph", text: "" }],
                    },
                  ],
                });
              }}
              className="admin-btn admin-btn-primary"
            >
              <Plus size={13} aria-hidden />
              Tambah bagian
            </button>
          </div>

          {/* References */}
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ink">
              Rujukan &amp; Sumber
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink/70">
              Setiap rujukan harus dikutip di teks lewat <code className="font-mono text-[11px]">[[ref:id]]</code>.
              Jangan mengarang fakta, angka, kutipan, atau URL — gunakan sumber yang benar-benar dibaca.
            </p>
            <div className="mt-4 space-y-3">
              {article.references.map((reference, refIndex) => (
                <div key={refIndex} className="border border-ink/20 bg-paper/70 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Rujukan {String(refIndex + 1).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        update({ references: article.references.filter((_, i) => i !== refIndex) })
                      }
                      className="admin-btn admin-btn-danger px-2 py-1"
                    >
                      <Trash2 size={11} aria-hidden />
                      Hapus
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <TextField
                      label="ID rujukan"
                      value={reference.id}
                      onChange={(id) => updateReference(refIndex, { id: id.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                      mono
                      hint="kebab-case, unik"
                    />
                    <SelectField
                      label="Jenis rujukan"
                      value={reference.referenceType ?? "Other"}
                      onChange={(referenceType) => updateReference(refIndex, { referenceType: referenceType as ReferenceType })}
                      options={REFERENCE_TYPES.map((value) => ({ value, label: value }))}
                    />
                    <TextField
                      label="Judul rujukan"
                      value={reference.title}
                      onChange={(title) => updateReference(refIndex, { title })}
                      className="sm:col-span-2"
                    />
                    <TextField label="Penulis / organisasi" value={reference.authorOrOrganization ?? ""} onChange={(authorOrOrganization) => updateReference(refIndex, { authorOrOrganization })} />
                    <TextField label="Penerbit" value={reference.publisher ?? ""} onChange={(publisher) => updateReference(refIndex, { publisher })} />
                    <TextField label="Tanggal terbit (bebas)" value={reference.publicationDate ?? ""} onChange={(publicationDate) => updateReference(refIndex, { publicationDate })} placeholder="2024 atau 2024-05" />
                    <TextField label="Tanggal diakses (YYYY-MM-DD)" value={reference.accessedAt ?? ""} onChange={(accessedAt) => updateReference(refIndex, { accessedAt })} mono placeholder="2026-12-30" />
                    <TextField label="URL (http/https)" value={reference.url} onChange={(url) => updateReference(refIndex, { url })} mono className="sm:col-span-2" placeholder="https://…" />
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                update({
                  references: [
                    ...article.references,
                    {
                      id: `rujukan-${article.references.length + 1}`,
                      title: "",
                      url: "",
                      referenceType: "Official Documentation",
                    },
                  ],
                })
              }
              className="admin-btn mt-3"
            >
              <Plus size={12} aria-hidden />
              Tambah rujukan
            </button>
          </section>

          {/* Relations */}
          <section className="admin-card p-4 sm:p-5">
            <h2 className="font-display text-[1.35rem] font-semibold uppercase leading-none text-ink">
              Relasi Artikel &amp; Kendaraan
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink/70">
              Relasi kendaraan juga terbentuk otomatis dari blok penerapan, blok kendaraan terkait, dan
              penanda <code className="font-mono text-[11px]">[[veh:slug|label]]</code> di teks.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div>
                <span className="admin-label">Artikel terkait (slug)</span>
                <div className="space-y-2">
                  {(article.relatedArticles ?? []).map((slug, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        list="available-article-slugs"
                        value={slug}
                        onChange={(event) => {
                          const next = [...(article.relatedArticles ?? [])];
                          next[index] = slugify(event.target.value) || event.target.value;
                          update({ relatedArticles: next });
                        }}
                        className="admin-input font-mono text-[12px]"
                        placeholder="slug-artikel"
                      />
                      <button
                        type="button"
                        aria-label="Hapus relasi artikel"
                        onClick={() =>
                          update({ relatedArticles: (article.relatedArticles ?? []).filter((_, i) => i !== index) })
                        }
                        className="admin-btn admin-btn-danger px-1.5 py-1"
                      >
                        <Trash2 size={11} aria-hidden />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => update({ relatedArticles: [...(article.relatedArticles ?? []), ""] })}
                  className="admin-btn mt-2"
                >
                  <Plus size={12} aria-hidden />
                  Tambah relasi artikel
                </button>
              </div>

              <div>
                <span className="admin-label">Kendaraan terkait</span>
                <div className="space-y-2">
                  {(article.relatedVehicles ?? []).map((entry, index) => (
                    <div key={index} className="space-y-1.5 border border-ink/15 bg-paper/60 p-2">
                      <div className="flex items-center gap-2">
                        <select
                          value={entry.slug}
                          onChange={(event) => {
                            const next = [...(article.relatedVehicles ?? [])];
                            next[index] = { ...entry, slug: event.target.value };
                            update({ relatedVehicles: next });
                          }}
                          className="admin-input"
                          aria-label={`Kendaraan terkait ${index + 1}`}
                        >
                          <option value="">— pilih kendaraan —</option>
                          {availableVehicles.map((option) => (
                            <option key={option.slug} value={option.slug}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          aria-label="Hapus relasi kendaraan"
                          onClick={() =>
                            update({ relatedVehicles: (article.relatedVehicles ?? []).filter((_, i) => i !== index) })
                          }
                          className="admin-btn admin-btn-danger px-1.5 py-1"
                        >
                          <Trash2 size={11} aria-hidden />
                        </button>
                      </div>
                      <input
                        value={entry.reason}
                        placeholder="Alasan keterkaitan (tampil ke pembaca)"
                        onChange={(event) => {
                          const next = [...(article.relatedVehicles ?? [])];
                          next[index] = { ...entry, reason: event.target.value };
                          update({ relatedVehicles: next });
                        }}
                        className="admin-input"
                        aria-label={`Alasan kendaraan terkait ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    update({ relatedVehicles: [...(article.relatedVehicles ?? []), { slug: "", reason: "" }] })
                  }
                  className="admin-btn mt-2"
                >
                  <Plus size={12} aria-hidden />
                  Tambah kendaraan terkait
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 xl:col-span-3">
          <section className="admin-card p-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-red">Validasi</h2>
            <p className="mt-2 text-[12px] leading-relaxed text-ink/70">
              {validation.errors.length === 0
                ? validation.warnings.length === 0
                  ? "Tidak ada temuan. Artikel siap diterbitkan."
                  : `Tidak ada kesalahan. ${validation.warnings.length} peringatan editorial.`
                : `${validation.errors.length} kesalahan harus diperbaiki sebelum terbit.`}
            </p>
            {validation.errors.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-t border-ink/15 pt-3">
                {validation.errors.map((issue, index) => (
                  <li key={`e-${index}`} className="flex gap-2 text-[12px] leading-snug text-red">
                    <TriangleAlert size={12} className="mt-0.5 shrink-0" aria-hidden />
                    <span>{issue.message}</span>
                  </li>
                ))}
              </ul>
            )}
            {validation.warnings.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-t border-ink/15 pt-3">
                {validation.warnings.map((issue, index) => (
                  <li key={`w-${index}`} className="text-[11.5px] leading-snug text-muted">
                    ⚠ {issue.message}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="admin-card p-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-red">Panduan Singkat</h2>
            <dl className="mt-3 space-y-3 text-[12px] leading-relaxed text-ink/75">
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink">Rujukan</dt>
                <dd>
                  <code className="font-mono text-[11px]">[[ref:id]]</code> untuk sitasi bernomor;{" "}
                  <code className="font-mono text-[11px]">[[tex:...]]</code> untuk rumus inline.
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink">Tautan internal</dt>
                <dd>
                  <code className="font-mono text-[11px]">[[art:slug|label]]</code> dan{" "}
                  <code className="font-mono text-[11px]">[[veh:slug|label]]</code>. Artikel yang belum
                  terbit akan dirender sebagai teks biasa.
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink">Penekanan</dt>
                <dd>
                  <code className="font-mono text-[11px]">**tebal**</code>,{" "}
                  <code className="font-mono text-[11px]">*miring*</code>, dan{" "}
                  <code className="font-mono text-[11px]">[teks](https://…)</code>.
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink">Kejujuran editorial</dt>
                <dd>
                  Nilai yang tidak tersedia ditulis &ldquo;Not available&rdquo; / &ldquo;Not verified&rdquo;.
                  Blok analogi wajib menyebut batasnya; interpretasi editorial memakai varian catatan
                  &ldquo;interpretation&rdquo;.
                </dd>
              </div>
            </dl>
          </section>

          <section className="admin-card p-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-red">Tindakan Berbahaya</h2>
            {isBaseline ? (
              <>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/70">
                  Artikel ini berasal dari arsip dasar (berkas TypeScript). Menghapus suntingan CMS
                  mengembalikan seluruh isi, hero, dan rujukan ke versi asli.
                </p>
                {hasOverride ? (
                  <form action={deleteArticleFormAction.bind(null, article.id)} className="mt-3">
                    <button type="submit" className="admin-btn admin-btn-danger w-full justify-center">
                      <Trash2 size={12} aria-hidden />
                      Kembalikan ke arsip dasar
                    </button>
                  </form>
                ) : (
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    Belum ada suntingan CMS untuk berkas ini.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/70">
                  Artikel CMS baru akan dihapus permanen dari basis data editorial. Media yang
                  terpasang tidak ikut terhapus.
                </p>
                <form action={deleteArticleFormAction.bind(null, article.id)} className="mt-3">
                  <button type="submit" className="admin-btn admin-btn-danger w-full justify-center">
                    <Trash2 size={12} aria-hidden />
                    Hapus artikel CMS
                  </button>
                </form>
              </>
            )}
          </section>
        </aside>
      </div>

      {actionBar}

      {pickerTarget && (
        <MediaPickerModal
          assets={mediaAssets}
          onPick={applyPickedMedia}
          onClose={() => setPickerTarget(null)}
        />
      )}
    </div>
  );

  function updateReference(index: number, patch: Partial<ArticleReference>) {
    update({
      references: article.references.map((reference, i) =>
        i === index ? { ...reference, ...patch } : reference,
      ),
    });
  }
}
