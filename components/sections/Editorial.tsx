import Arrow from "../ui/Arrow";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { slug } from "@/lib/site";
import { stats, fields } from "@/lib/data";

export function Stats() {
  return <section className="border-y border-line bg-white"><div className="wrap grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
    {stats.map((s, i) => <Reveal key={s.l} delay={i * 0.06} className="lg:border-l lg:border-line lg:pl-8 lg:first:border-0 lg:first:pl-0">
      <p className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">{s.v}</p><p className="mt-1 text-sm text-mute">{s.l}</p></Reveal>)}
    <p className="col-span-2 text-xs text-mute lg:col-span-4"><Badge tone="lav">DEMO</Badge> <span className="ml-2">Audience and community figures will appear here once verified data is supplied.</span></p>
  </div></section>;
}

export function Intro() {
  const pillars = [["People", "Students, researchers, academics and professionals in one network."], ["Knowledge", "Programmes and talks that cross disciplines instead of staying inside them."], ["Opportunities", "Papers, scholarships, fellowships and conferences, discovered in one place."]];
  return <section id="about" className="scroll-mt-24 py-24 md:py-32"><div className="wrap grid gap-14 lg:grid-cols-12">
    <div className="lg:col-span-7"><SectionHead eyebrow="About AcademIQ" title="An interdisciplinary network built around where you are heading." />
      <Reveal className="mt-8 max-w-xl"><p className="text-lg leading-relaxed text-mute">AcademIQ connects people, knowledge and opportunities across education, research, innovation and professional development, so that discovering the next step is no longer a matter of luck.</p>
        <Button className="mt-8" variant="dark" href="/about">Our story</Button></Reveal></div>
    <ul className="divide-y divide-line border-y border-line lg:col-span-5 lg:self-end">
      {pillars.map(([t, d], i) => <Reveal key={t} delay={i * 0.08}><li className="group flex items-start gap-5 py-6"><span className="font-display text-sm font-bold text-brand-deep">0{i + 1}</span>
        <div className="flex-1"><h3 className="text-xl font-bold tracking-tight">{t}</h3><p className="mt-1 text-mute">{d}</p></div>
        <Arrow className="mt-1.5 h-3.5 w-3.5 text-brand-deep transition-transform duration-micro group-hover:-translate-y-1 group-hover:translate-x-1" /></li></Reveal>)}
    </ul></div></section>;
}

export function Fields() {
  return <section id="fields" className="scroll-mt-24 bg-white py-24 md:py-32"><div className="wrap">
    <SectionHead eyebrow="Academic fields" title="Nine fields. One conversation." />
    <div className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
      {fields.map((f, i) => <Reveal key={f} delay={(i % 3) * 0.05}><a href={`/fields/${slug(f)}`} className="group flex h-full min-h-[132px] flex-col justify-between border-b border-r border-line p-6 transition-colors duration-card hover:bg-ivory">
        <span className="text-xs font-bold text-brand-deep">{String(i + 1).padStart(2, "0")}</span>
        <span className="flex items-end justify-between gap-4 font-display text-xl font-bold tracking-tight">{f}<Arrow className="h-3.5 w-3.5 shrink-0 text-brand-deep opacity-0 transition-all duration-card group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" /></span></a></Reveal>)}
    </div></div></section>;
}

export function Collaboration() {
  return <section className="relative overflow-hidden bg-navy py-28 text-white md:py-36">
    <svg className="pointer-events-none absolute -right-40 top-1/2 h-[720px] w-[720px] -translate-y-1/2 text-white/10" viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden>
      {[60, 110, 160, 210].map((r) => <circle key={r} cx="200" cy="200" r={r} />)}<path d="M200 200 L340 60 M340 60 H300 M340 60 V100" strokeWidth="2" /></svg>
    <div className="wrap relative"><SectionHead light eyebrow="Global collaboration" title="Ideas travel further when disciplines and borders are not barriers." sub="AcademIQ is designed as an international ecosystem: learners, experts and institutions working across fields, time zones and career stages." />
      <Reveal className="mt-12 flex flex-wrap gap-3">{["Cross-disciplinary", "International", "Open to institutions", "Early-career friendly"].map((t) => <span key={t} className="rounded-pill border border-white/20 px-4 py-2 text-sm text-white/80">{t}</span>)}</Reveal></div></section>;
}
