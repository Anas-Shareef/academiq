import Image from "next/image";
import type { PortraitTheme, TeamProfile } from "@/lib/leadership";
import Avatar from "../ui/Avatar";

/**
 * Layer order: brand gradient → geometric linework → soft light → transparent
 * portrait → subtle corner mark. Everything decorative sits *behind* the person,
 * so nothing is ever drawn over the face.
 *
 * The image is a real background-removed WebP cut-out. `object-fit: cover`
 * re-composes it inside the frame as the Spotlight carousel genuinely resizes
 * the card — the photograph itself is never scaled or distorted independently.
 */

function FounderArt() {
  return (
    <svg viewBox="0 0 1000 1250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* architectural arch + colonnade */}
      <g fill="none" stroke="#1769FF" strokeWidth="2.2" opacity="0.16">
        <path d="M104 1250 V560a396 396 0 0 1 792 0v690" />
        <path d="M178 1250 V575a322 322 0 0 1 644 0v675" />
        <path d="M252 1250 V595a248 248 0 0 1 496 0v655" />
        <path d="M396 1250V420M604 1250V420" opacity="0.55" />
        <path d="M500 236V1250" opacity="0.35" />
      </g>
      <g fill="none" stroke="#08152B" strokeWidth="1.6" opacity="0.06">
        <path d="M0 300h1000M0 520h1000M0 760h1000M0 1010h1000" />
      </g>
      <g fill="#1769FF" opacity="0.2">
        <circle cx="132" cy="300" r="5" />
        <circle cx="868" cy="520" r="5" />
        <circle cx="132" cy="1010" r="5" />
      </g>
    </svg>
  );
}

function CyanArt() {
  return (
    <svg viewBox="0 0 1000 1250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* thin academic line structures + concentric arcs */}
      <g fill="none" stroke="#0B5E75" strokeWidth="2" opacity="0.15">
        <path d="M-40 990 L1040 610" />
        <path d="M-40 1080 L1040 700" />
        <path d="M-40 1170 L1040 790" />
        <path d="M120 1250 L120 330M180 1250 L180 330" opacity="0.55" />
      </g>
      <g fill="none" stroke="#0A4A5C" strokeWidth="1.8" opacity="0.12">
        <circle cx="880" cy="1110" r="200" />
        <circle cx="880" cy="1110" r="300" />
        <circle cx="880" cy="1110" r="400" />
      </g>
      <g fill="none" stroke="#12BFEA" strokeWidth="2.4" opacity="0.28">
        <path d="M760 150a150 150 0 0 1 150 150" />
        <path d="M730 110a210 210 0 0 1 210 210" />
      </g>
    </svg>
  );
}

function VioletArt() {
  return (
    <svg viewBox="0 0 1000 1250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* delicate circular geometry with a cyan accent */}
      <g fill="none" stroke="#6C5CE0" strokeWidth="2" opacity="0.14">
        <circle cx="790" cy="300" r="190" />
        <circle cx="790" cy="300" r="280" />
        <circle cx="210" cy="1010" r="170" />
        <circle cx="210" cy="1010" r="250" />
        <path d="M-40 620 L1040 400" opacity="0.5" />
      </g>
      <g fill="none" stroke="#12BFEA" strokeWidth="2.4" opacity="0.24">
        <path d="M96 250a140 140 0 0 0 140 140" />
        <path d="M60 210a210 210 0 0 0 210 210" />
      </g>
      <g fill="#6C5CE0" opacity="0.2">
        <circle cx="790" cy="300" r="5" />
        <circle cx="210" cy="1010" r="5" />
      </g>
    </svg>
  );
}

const ART: Record<PortraitTheme, () => JSX.Element> = {
  founder: FounderArt,
  cyan: CyanArt,
  violet: VioletArt,
};

export default function SpotlightPortrait({
  p,
  priority = false,
  compact = false,
  sizes = "(max-width: 767px) 80vw, 560px",
}: {
  p: TeamProfile;
  priority?: boolean;
  compact?: boolean;
  sizes?: string;
}) {
  const theme: PortraitTheme = p.theme ?? "founder";
  const Art = ART[theme];

  return (
    <span
      className={`portrait-stage portrait-${theme}${compact ? " portrait-compact" : ""}`}
    >
      <span className="portrait-bg" aria-hidden="true" />
      <span className="portrait-art" aria-hidden="true">
        <Art />
      </span>
      <span className="portrait-glow" aria-hidden="true" />
      <span className="portrait-floor" aria-hidden="true" />

      {p.photo ? (
        <Image
          src={p.photo}
          alt={`${p.name}, ${p.role} of AcademIQ`}
          fill
          sizes={sizes}
          priority={priority}
          className="portrait-img"
        />
      ) : (
        <Avatar p={p} className="portrait-fallback" />
      )}

      <svg className="portrait-mark" viewBox="-4 -4 381 374" aria-hidden="true">
        <polygon
          points="30,0 373,0 373,366 289,366 289,144 109,366 0,366 233,78 30,78"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
