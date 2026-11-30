import Link from "next/link";

interface StrataLogoProps {
  variant?: "default" | "vermilion" | "monogram";
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  showGlyph?: boolean;
  className?: string;
}

export function StrataLogo({
  variant = "default",
  size = "md",
  href,
  showGlyph = true,
  className = "",
}: StrataLogoProps) {
  const colorClass =
    variant === "vermilion"
      ? "text-vermilion"
      : variant === "monogram"
      ? "text-carbon"
      : "text-ink-primary";

  const textSizeClass =
    size === "xl"
      ? "text-[56px] sm:text-[72px] leading-none"
      : size === "lg"
      ? "text-[26px] sm:text-[32px] leading-none"
      : size === "sm"
      ? "text-[16px] leading-none"
      : "text-[20px] leading-none";

  const glyphSize =
    size === "xl" ? 36 : size === "lg" ? 22 : size === "sm" ? 15 : 18;

  const content = (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${colorClass} ${className}`}
    >
      {showGlyph && (
        <svg
          width={glyphSize}
          height={glyphSize}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <polygon
            points="2,4 22,4 19,8 2,8"
            fill="currentColor"
          />
          <polygon
            points="2,10 19,10 16,14 2,14"
            fill="currentColor"
            opacity="0.82"
          />
          <polygon
            points="2,16 16,16 13,20 2,20"
            fill="#E64A2E"
          />
        </svg>
      )}
      <span className={`font-fauna tracking-[-0.03em] ${textSizeClass}`}>
        STRATA
      </span>
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="STRATA Home"
        className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
      >
        {content}
      </Link>
    );
  }

  return content;
}
