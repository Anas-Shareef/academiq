import Avatar from "../ui/Avatar";
import Reveal from "../ui/Reveal";
import Badge from "../ui/Badge";
import SectionHead from "../ui/SectionHead";
import { founder, cofounders, coreTeam, type Profile } from "@/lib/data";

export function Leadership() {
  return <section className="bg-white py-24 md:py-32"><div className="wrap"><SectionHead eyebrow="Leadership" title="The people behind AcademIQ." />
    <p className="mt-4 text-xs text-mute"><Badge tone="ink">PLACEHOLDER</Badge> <span className="ml-2">Names, portraits and descriptions are generic stand-ins.</span></p>
    <div className="relative mt-12 grid gap-5 lg:grid-cols-12">
      <Reveal className="lg:col-span-7"><article className="grid h-full overflow-hidden rounded-card border border-line bg-ivory sm:grid-cols-2">
        <Avatar p={founder} className="aspect-[4/5] h-full w-full sm:aspect-auto" />
        <div className="flex flex-col justify-end p-7 md:p-9"><Badge className="self-start">{founder.role}</Badge><h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight">{founder.name}</h3><p className="mt-3 text-mute">{founder.bio}</p></div></article></Reveal>
      <div className="grid gap-5 lg:col-span-5">{cofounders.map((c, i) => <Reveal key={c.id} delay={0.1 + i * 0.08}><article className="flex h-full items-center gap-5 rounded-card border border-line bg-ivory p-4 pr-6">
        <Avatar p={c} className="h-28 w-24 shrink-0 rounded-2xl" /><div><Badge tone="line">{c.role}</Badge><h3 className="mt-2 font-display text-xl font-bold tracking-tight">{c.name}</h3><p className="mt-1 text-sm text-mute">{c.bio}</p></div></article></Reveal>)}</div>
      <span aria-hidden className="pointer-events-none absolute left-[58.3%] top-1/2 hidden h-px w-5 -translate-x-full bg-brand-sky lg:block" /></div></div></section>;
}

const Mini = ({ p }: { p: Profile }) => <article className="flex items-center gap-4 rounded-card border border-line bg-white p-3 pr-5"><Avatar p={p} className="h-16 w-16 shrink-0 rounded-full" />
  <div><p className="text-xs font-bold uppercase tracking-wider text-brand-deep">{p.role}</p><h3 className="font-display font-bold">{p.name}</h3><p className="text-sm text-mute">{p.bio}</p></div></article>;

export function CoreTeam() {
  return <section className="py-20"><div className="wrap grid items-center gap-8 lg:grid-cols-12"><Reveal className="lg:col-span-4"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">Core team</p><h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight">The craft behind the platform.</h2></Reveal>
    <div className="grid gap-4 md:grid-cols-2 lg:col-span-8">{coreTeam.map((p) => <Reveal key={p.id}><Mini p={p} /></Reveal>)}</div></div></section>;
}
