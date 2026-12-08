import type { TeamProfile } from "@/lib/leadership";
const BG = ["#DCEBFA", "#E6E0FA", "#D7F0F3", "#F3E8D8", "#E3EDE0"], SKIN = ["#C9A98C", "#A97C5B", "#E2BFA0", "#8D5F43", "#D2A683"];
// Generic neutral placeholder — NOT a real person. Pass `photo` in lib/leadership.ts to replace.
export default function Avatar({ p, className = "" }: { p: Pick<TeamProfile, "name" | "role" | "variant" | "photo">; className?: string }) {
  if (p.photo) return <img src={p.photo} alt={`${p.name}, ${p.role} of AcademIQ`} loading="lazy" decoding="async" className={`object-cover ${className}`} />;
  const v = p.variant % 5;
  return (
    <svg viewBox="0 0 200 240" role="img" aria-label={`Placeholder portrait for ${p.name}`} className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="240" fill={BG[v]} />
      <path d="M10 240 C22 182 66 168 100 168 C134 168 178 182 190 240Z" fill="#08152B" />
      <rect x="88" y="140" width="24" height="34" fill={SKIN[v]} />
      <ellipse cx="100" cy="108" rx="40" ry="46" fill={SKIN[v]} />
      <path d={v % 2 ? "M58 104 C52 54 148 50 142 104 C136 78 64 78 58 104Z" : "M60 100 C60 58 140 58 140 100 C126 84 74 84 60 100Z"} fill="#1a1a2e" />
      {v > 1 && <g fill="none" stroke="#08152B" strokeWidth="3"><rect x="72" y="104" width="22" height="16" rx="5" /><rect x="106" y="104" width="22" height="16" rx="5" /><path d="M94 111h12" /></g>}
    </svg>
  );
}
