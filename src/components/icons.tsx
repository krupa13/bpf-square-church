import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ChurchLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path d="M22 6h4v7h7v4h-7v25h-4V17h-7v-4h7V6Z" fill="currentColor" />
      <path
        d="M10 42V18.5l6-4.5 8 6 8-6 6 4.5V42"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
