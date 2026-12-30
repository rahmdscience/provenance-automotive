"use client";

import { useTransition } from "react";
import { Plus } from "lucide-react";
import { createArticleAction } from "../actions";

export function NewArticleButton({ label = "Artikel Baru" }: { label?: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      className="admin-btn admin-btn-primary"
      onClick={() => startTransition(() => createArticleAction())}
    >
      <Plus size={14} strokeWidth={2} aria-hidden />
      {pending ? "Menyiapkan…" : label}
    </button>
  );
}
