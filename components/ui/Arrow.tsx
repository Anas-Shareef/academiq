import { SVGProps } from "react";
// Geometry traced from the AcademIQ logo mark (1080px canvas, normalised to 373×366).
export const ARROW_POINTS = "30,0 373,0 373,366 289,366 289,144 109,366 0,366 233,78 30,78";
type Props = SVGProps<SVGSVGElement> & { gradient?: boolean; outline?: boolean };
export default function Arrow({ gradient, outline, ...p }: Props) {
  return (
    <svg viewBox="-4 -4 381 374" aria-hidden="true" {...p}>
      {gradient && <defs><linearGradient id="aq-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#75C9D9" /><stop offset=".35" stopColor="#3E9FD7" />
        <stop offset=".7" stopColor="#1C6FC2" /><stop offset="1" stopColor="#0443AB" /></linearGradient></defs>}
      <polygon data-arrow-shape points={ARROW_POINTS} pathLength={1}
        fill={outline ? "none" : gradient ? "url(#aq-g)" : "currentColor"}
        stroke={outline ? "currentColor" : "none"} strokeWidth={outline ? 3 : 0} strokeLinejoin="miter" />
    </svg>
  );
}
