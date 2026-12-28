interface PhotoCreditProps {
  credit: {
    author: string;
    license: string;
    sourceUrl: string;
    title?: string;
  };
  prefix?: string;
  className?: string;
}

/** Shared photo attribution line. Credits always come from `photos.ts`. */
export function PhotoCredit({ credit, prefix = "Foto", className = "" }: PhotoCreditProps) {
  return (
    <p
      className={`font-mono text-[9.5px] leading-relaxed tracking-[0.06em] text-muted ${className}`}
    >
      {prefix}: {credit.author} · {credit.license} ·{" "}
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={credit.title ? `Sumber berkas: ${credit.title}` : "Sumber berkas"}
        className="underline decoration-muted/50 underline-offset-2 transition-colors hover:text-red"
      >
        sumber berkas
      </a>
    </p>
  );
}
