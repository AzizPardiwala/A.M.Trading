import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

/**
 * A.M. Trading brand mark using actual logo assets.
 * Light variant uses transparent logo; dark variant uses white logo.
 * Logo aspect ratio: 1728:324 = 5.33:1
 */
export function Logo({ variant = "light", compact = false }: LogoProps) {
  const onDark = variant === "dark";
  const logoSrc = onDark ? "/logo-dark.png" : "/logo-light.png";
  // Logo aspect ratio is 1728:324 = 5.33:1
  // At 56px height, width should be 56 * 5.33 ≈ 298px
  const height = compact ? 40 : 56;
  const width = Math.round(height * (1728 / 324));

  return (
    <Link
      href="/"
      aria-label="A.M. Trading — Home"
      className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      {/* Logo image only */}
      <img
        src={logoSrc}
        alt="A.M. Trading"
        width={width}
        height={height}
        className="shrink-0"
        loading="eager"
        decoding="async"
        style={{
          objectFit: "contain",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
        }}
      />
    </Link>
  );
}