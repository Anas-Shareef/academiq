import type { TeamProfile } from "@/lib/leadership";
import Avatar from "../ui/Avatar";

// Shows an approved photo when `photo` exists; otherwise the neutral illustrated placeholder.
// The frame genuinely changes width in the carousel, so object-cover re-composes the portrait.
export default function SpotlightPortrait({ p, active }: { p: TeamProfile; active: boolean }) {
  if (p.photo) {
    return (
      <img
        src={p.photo}
        alt={`${p.name}, ${p.role} of AcademIQ`}
        loading="lazy"
        decoding="async"
        className="spotlight-img"
        style={{ objectPosition: active ? "50% 28%" : "50% 22%" }}
      />
    );
  }
  return <Avatar p={p} className="spotlight-img" />;
}
