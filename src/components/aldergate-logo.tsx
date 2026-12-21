interface AldergateLogoProps {
  tone?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Signature corner-bracketed [ALDERGATE] serif wordmark inspired by
 * institutional accounting and private advisory typography.
 */
export function AldergateLogo({
  tone = "dark",
  showSubtitle = false,
  className = "",
}: AldergateLogoProps) {
  const isLight = tone === "light";
  const bracketColor = isLight ? "border-sage" : "border-forest-accent";
  const textColor = isLight ? "text-alabaster" : "text-ink";
  const subColor = isLight ? "text-muted-inverse" : "text-muted-ink";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative inline-flex items-center px-2.5 py-1">
        {/* Four architectural corner brackets */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l ${bracketColor}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 right-0 h-2 w-2 border-t border-r ${bracketColor}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-2 w-2 border-b border-l ${bracketColor}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 right-0 h-2 w-2 border-b border-r ${bracketColor}`}
        />
        <span
          className={`font-serif text-[18px] leading-none tracking-[0.18em] uppercase ${textColor}`}
        >
          Aldergate
        </span>
      </span>
      {showSubtitle ? (
        <span
          className={`hidden font-mono text-[10px] uppercase tracking-[0.18em] sm:inline ${subColor}`}
        >
          Advisory
        </span>
      ) : null}
    </span>
  );
}
