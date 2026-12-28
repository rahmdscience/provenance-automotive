"use client";

import { useId, useState } from "react";

/**
 * Inline glossary term. The definition is revealed by click or keyboard
 * (Enter/Space), so touch readers never depend on a hover-only tooltip.
 */
export function GlossaryTerm({ term, definition }: { term: string; definition: string }) {
  const [open, setOpen] = useState(false);
  const popId = useId();

  return (
    <span className="knowledge-term-wrap">
      <button
        type="button"
        className="knowledge-term"
        aria-expanded={open}
        aria-controls={popId}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) setOpen(false);
        }}
      >
        {term}
      </button>
      {open && (
        <span id={popId} role="note" className="knowledge-term-pop">
          <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-ivory/60">
            Istilah
          </span>
          {definition}
        </span>
      )}
    </span>
  );
}
