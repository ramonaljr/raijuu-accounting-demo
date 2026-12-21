interface AldergateLogoProps {
  tone?: "light" | "dark";
  showSubtitle?: boolean;
  size?: "sm" | "md" | "xl";
  className?: string;
}

/**
 * Signature corner-bracketed [ALDERGATE] serif wordmark inspired by
 * institutional accounting and private advisory typography.
 */
export function AldergateLogo({
  tone = "dark",
  showSubtitle = false,
  size = "md",
  className = "",
}: AldergateLogoProps) {
  const isLight = tone === "light";
  const bracketColor = isLight ? "border-alabaster/70" : "border-ink/65";
  const textColor = isLight ? "text-alabaster" : "text-ink";
  const subColor = isLight ? "text-muted-inverse" : "text-muted-ink";

  const sizeStyles =
    size === "xl"
      ? {
          box: "px-3.5 py-1.5 sm:px-5 sm:py-2",
          bracket: "h-2.5 w-2.5 sm:h-3.5 sm:w-3.5",
          text: "text-[clamp(2.15rem,4.6vw,3.8rem)] tracking-[0.06em]",
        }
      : size === "sm"
      ? {
          box: "px-2 py-0.5",
          bracket: "h-1.5 w-1.5",
          text: "text-[14px] tracking-[0.16em]",
        }
      : {
          box: "px-2.5 py-1",
          bracket: "h-2 w-2",
          text: "text-[18px] tracking-[0.18em]",
        };

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className={`relative inline-flex items-center ${sizeStyles.box}`}>
        {/* Four architectural corner brackets */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 border-t border-l ${sizeStyles.bracket} ${bracketColor}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 right-0 border-t border-r ${sizeStyles.bracket} ${bracketColor}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 border-b border-l ${sizeStyles.bracket} ${bracketColor}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 right-0 border-b border-r ${sizeStyles.bracket} ${bracketColor}`}
        />
        <span
          className={`font-serif leading-none uppercase ${sizeStyles.text} ${textColor}`}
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
