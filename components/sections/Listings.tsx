import Arrow from "../ui/Arrow";
import Badge from "../ui/Badge";
import Card from "../ui/Card";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";
import Button from "../ui/Button";
const SL = ["critical-thinking", "expert-talks", "scholarship-phd-mentorship"];
import { programmes, opportunities, events } from "@/lib/data";

export function Programmes() {
  return <section id="programmes" className="scroll-mt-24 py-24 md:py-32"><div className="wrap"><SectionHead eyebrow="Featured programmes" title="Learn with structure. Grow with people." />
    <p className="mt-4 text-xs text-mute"><Badge tone="lav">DEMO</Badge> <span className="ml-2">Status labels are illustrative until confirmed.</span></p>
    <div className="mt-10 grid gap-5 md:grid-cols-3">{programmes.map((p, i) => <Reveal key={p.t} delay={i * 0.08} className="h-full"><Card className="flex h-full flex-col p-7">
      <div className="flex items-center justify-between"><Badge tone={p.tone}>{p.s}</Badge><span className="text-xs text-mute">{p.m}</span></div>
      <h3 className="mt-10 font-display text-2xl font-bold leading-tight tracking-tight">{p.t}</h3><p className="mt-3 flex-1 text-mute">{p.d}</p>
      <a href={`/programmes/${SL[i]}`} className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-deep">{p.s === "Coming Soon" ? "Join the waitlist" : "View programme"}<Arrow className="h-3 w-3 transition-transform duration-micro group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a></Card></Reveal>)}</div></div></section>;
}

export function Opportunities() {
  return <section id="opportunities" className="scroll-mt-24 bg-white py-24 md:py-32"><div className="wrap">
    <div className="flex flex-wrap items-end justify-between gap-6"><SectionHead eyebrow="Latest opportunities" title="Find your next step." /><Button variant="secondary" href="/opportunities">Browse all</Button></div>
    <p className="mt-4 text-xs text-mute"><Badge tone="ink">DEMO</Badge> <span className="ml-2">Sample records, not real listings.</span></p>
    <ul className="mt-8 border-t border-line">{opportunities.map((o, i) => <Reveal key={o.t} delay={i * 0.05}><li><a href="/opportunities" className="group grid items-center gap-3 border-b border-line py-6 transition-colors duration-card hover:bg-ivory md:grid-cols-12 md:px-3">
      <span className="md:col-span-2"><Badge>{o.c}</Badge></span>
      <span className="md:col-span-5"><span className="block font-display text-xl font-bold tracking-tight">{o.t}</span><span className="text-sm text-mute">{o.o} · {o.loc}</span></span>
      <span className="text-sm font-medium md:col-span-4">{o.dl}</span>
      <Arrow className="hidden h-4 w-4 justify-self-end text-brand-deep transition-transform duration-micro group-hover:-translate-y-1 group-hover:translate-x-1 md:block" /></a></li></Reveal>)}</ul></div></section>;
}

export function Events() {
  return <section id="events" className="scroll-mt-24 py-24 md:py-32"><div className="wrap"><SectionHead eyebrow="Events & expert talks" title="Coming up." />
    <p className="mt-4 text-xs text-mute"><Badge tone="lav">DEMO</Badge> <span className="ml-2">No confirmed dates or speakers yet.</span></p>
    <div className="mt-10 grid gap-5 md:grid-cols-3">{events.map((e, i) => <Reveal key={e.t} delay={i * 0.08}><Card className="h-full p-7">
      <p className="font-display text-sm font-extrabold tracking-wider text-brand-deep">{e.d}</p><h3 className="mt-6 font-display text-xl font-bold leading-snug tracking-tight">{e.t}</h3>
      <p className="mt-3 text-mute">{e.x}</p><div className="mt-6"><Badge tone="line">{e.s}</Badge></div></Card></Reveal>)}</div></div></section>;
}
