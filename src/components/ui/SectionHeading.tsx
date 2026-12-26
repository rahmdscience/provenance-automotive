interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  /** Optional extra content on the right of the heading */
  aside?: React.ReactNode;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  index,
  kicker,
  title,
  description,
  aside,
  light = false,
  className = "",
}: SectionHeadingProps) {
  const hairline = light ? "border-ivory/25" : "border-ink/20";
  const muted = light ? "text-ivory/60" : "text-muted";

  return (
    <div className={`border-t ${hairline} pt-5 ${className}`}>
      <div className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] ${muted}`}>
        <span aria-hidden className="inline-block h-2 w-2 bg-red" />
        <span>{index}</span>
        <span aria-hidden>/</span>
        <span>{kicker}</span>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.012em] lg:col-span-7">
          {title}
        </h2>
        {(description || aside) && (
          <div className="flex flex-col gap-5 lg:col-span-5">
            {description && (
              <p className={`max-w-lg text-[15px] leading-relaxed ${light ? "text-ivory/70" : "text-ink/80"}`}>
                {description}
              </p>
            )}
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}
