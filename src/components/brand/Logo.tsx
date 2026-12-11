import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

/**
 * A.M. Trading brand mark.
 * Monogram: serif "AM" ligature in a thin gold-ringed forest tile,
 * wordmark set in tracked caps. Works on light (header) and dark (footer).
 */
export function Logo({ variant = "light", compact = false }: LogoProps) {
  const onDark = variant === "dark";
  return (
    <Link
      href="/"
      aria-label="A.M. Trading — Home"
      className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      {/* Monogram tile */}
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center justify-center ${
          compact ? "h-9 w-9" : "h-11 w-11"
        } rounded-[4px] ${
          onDark ? "bg-white/10 ring-1 ring-white/25" : "bg-primary ring-1 ring-primary"
        }`}
      >
        <span
          className={`font-display font-semibold leading-none tracking-tight ${
            compact ? "text-[15px]" : "text-[19px]"
          } ${onDark ? "text-white" : "text-white"}`}
        >
          AM
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-x-2 bottom-1.5 h-px bg-accent"
        />
      </span>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.08em] ${
            compact ? "text-[17px]" : "text-[21px]"
          } ${onDark ? "text-white" : "text-text-primary"}`}
        >
          A.M. <span className={onDark ? "text-accent" : "text-primary"}>Trading</span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.32em] ${
              onDark ? "text-white/60" : "text-text-muted"
            }`}
          >
            Wholesale Distributors
          </span>
        )}
      </span>
    </Link>
  );
}
