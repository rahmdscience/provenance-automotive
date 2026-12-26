interface DetailHeadingProps {
  index: string;
  kicker: string;
  title: string;
  jp?: string;
  light?: boolean;
  description?: string;
  className?: string;
}

export function DetailHeading({
  index,
  kicker,
  title,
  jp,
  light = false,
  description,
  className = "",
}: DetailHeadingProps) {
  return (
    <div className={`border-t pt-5 ${light ? "border-ivory/25" : "border-ink/20"} ${className}`}>
      <div className="flex items-start justify-between gap-6">
        <p
          className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.2em] ${
            light ? "text-ivory/60" : "text-muted"
          }`}
        >
          <span aria-hidden className="inline-block h-2 w-2 bg-red" />
          <span className={light ? "text-ivory" : "text-ink"}>{index}</span>
          <span aria-hidden>/</span>
          <span>{kicker}</span>
        </p>
        {jp && (
          <span
            aria-hidden
            className={`hidden shrink-0 font-jp text-[10px] tracking-[0.36em] sm:block ${
              light ? "text-ivory/40" : "text-muted/80"
            }`}
          >
            {jp}
          </span>
        )}
      </div>
      <h2
        className={`mt-5 max-w-4xl font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-bold uppercase leading-[0.92] tracking-[-0.012em] ${
          light ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-[15px] leading-relaxed ${
            light ? "text-ivory/70" : "text-ink/75"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
