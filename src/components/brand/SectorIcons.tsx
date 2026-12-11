import type { SVGProps } from "react";

/**
 * Consistent line-icon set for "Who We Serve" sectors.
 * Single stroke weight, 24px grid — replaces emoji glyphs.
 */

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function BakeryIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M5.5 9v11h13V9" />
      <path d="M9 20v-5.5h6V20" />
      <path d="M12 4v2.2" />
    </Base>
  );
}

export function CafeIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
      <path d="M17 10.5h1.6a2.4 2.4 0 0 1 0 4.8H17" />
      <path d="M7.5 5.5c0-.8.8-1 .8-1.8M11 5.5c0-.8.8-1 .8-1.8" />
      <path d="M3.5 21h14" />
    </Base>
  );
}

export function RestaurantIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 3v7a2 2 0 0 0 2 2v9" />
      <path d="M6 3v5" />
      <path d="M2.8 3h2.4" />
      <path d="M17.5 3c-1.8 1.6-2.7 4-2.7 6.5 0 2 .8 3 2.7 3V21" />
      <path d="M17.5 3v9.5" />
    </Base>
  );
}

export function HotelIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
      <path d="M16 10h2.5a1.5 1.5 0 0 1 1.5 1.5V21" />
      <path d="M2.5 21h19" />
      <path d="M8 7h2M8 11h2M8 15h2M12 7h0M12 11h0M12 15h0" />
      <path d="M9.5 21v-3h3v3" />
    </Base>
  );
}

export function CateringIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 17.5h18" />
      <path d="M5 17.5a7 7 0 0 1 14 0" />
      <path d="M12 10.5V9" />
      <circle cx="12" cy="7.5" r="1" />
      <path d="M4 21h16" />
    </Base>
  );
}

export function RetailIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 4h16l-1.2 6H5.2L4 4Z" />
      <path d="M5.8 10v9h12.4v-9" />
      <path d="M9.5 19v-4h5v4" />
      <path d="M4 4a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3" />
    </Base>
  );
}
