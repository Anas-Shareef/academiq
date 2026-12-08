import FocusReveal from "../FocusReveal";
import Reveal from "./Reveal";
export default function SectionHead({ eyebrow, title, sub, light }: { eyebrow: string; title: string; sub?: string; light?: boolean }) {
  return <Reveal className="max-w-3xl"><p className={`mb-4 text-xs font-bold uppercase tracking-[0.18em] ${light ? "text-brand-cyan" : "text-brand-deep"}`}>{eyebrow}</p>
    <FocusReveal as="h2" className="h2" text={title} />{sub && <p className={`mt-5 max-w-xl text-lg leading-relaxed ${light ? "text-white/70" : "text-mute"}`}>{sub}</p>}</Reveal>;
}
