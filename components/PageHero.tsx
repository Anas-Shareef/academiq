import Arrow from "./ui/Arrow";
import FocusReveal from "./FocusReveal";
export default function PageHero({ eyebrow, title, sub, tone = "#1769FF", children }: { eyebrow: string; title: string; sub?: string; tone?: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-offwhite pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="axis-grid pointer-events-none absolute inset-0" aria-hidden />
      <Arrow gradient className="pointer-events-none absolute -right-16 top-24 w-[min(50vw,380px)] opacity-[.12]" />
      <div className="wrap relative"><p className="mb-4 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: tone }}>{eyebrow}</p>
        <FocusReveal as="h1" text={title} className="max-w-4xl font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]" />
        {sub && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{sub}</p>}{children && <div className="mt-6">{children}</div>}</div>
    </header>
  );
}
