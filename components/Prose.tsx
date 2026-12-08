import PageHero from "./PageHero";
export default function Prose({ eyebrow, title, sub, sections, children }: { eyebrow: string; title: string; sub?: string; sections: { id?: string; h: string; p: string }[]; children?: React.ReactNode }) {
  return <><PageHero eyebrow={eyebrow} title={title} sub={sub} /><section className="py-16"><div className="wrap max-w-3xl space-y-10">{sections.map((s) => <div key={s.h} id={s.id} className="scroll-mt-28"><h2 className="font-display text-2xl font-extrabold tracking-tight">{s.h}</h2><p className="mt-3 leading-relaxed text-mute">{s.p}</p></div>)}</div></section>{children}</>;
}
