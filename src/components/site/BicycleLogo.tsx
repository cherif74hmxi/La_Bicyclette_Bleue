import type { SVGProps } from "react";

/** Small line-art blue bicycle, used in the logo badge and as a decorative motif. */
export function BicycleLogo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="16" cy="46" r="11" />
      <circle cx="48" cy="46" r="11" />
      <path d="M16 46 L30 22 L46 22" />
      <path d="M30 22 L40 46 L48 46" />
      <path d="M22 22 L34 22" />
      <circle cx="16" cy="46" r="1.5" fill="currentColor" />
      <circle cx="48" cy="46" r="1.5" fill="currentColor" />
      <path d="M44 20 q3 -6 8 -4" />
    </svg>
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 21s-7-4.534-9.428-9.094C1.04 8.86 2.59 5 6.2 5c2.07 0 3.4 1.1 4.3 2.4l1.5 2 1.5-2C14.4 6.1 15.73 5 17.8 5c3.61 0 5.16 3.86 3.628 6.906C19 16.466 12 21 12 21z"/>
    </svg>
  );
}