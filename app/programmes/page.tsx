import PageHero from "@/components/PageHero";
import Link from "next/link";
import { PROGRAMMES, TONE, meta } from "@/lib/site";
export const metadata = meta("Programmes", "Workshops, expert talks and mentorship from AcademIQ.");
export default function Page() {
  return <><PageHero eyebrow="Programmes" title="Learn with structure. Grow with people." tone="#6366F1" />
    <section className="py-16"><div className="wrap grid gap-5 md:grid-cols-3">{PROGRAMMES.map((p) => { const c = TONE[p.tone]; return (
      <Link key={p.slug} href={`/programmes/${p.slug}`} className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border p-8 transition-transform duration-card hover:-translate-y-1.5" style={{ background: `${c}1c`, borderColor: `${c}38` }}>
        <span aria-hidden className="absolute right-5 top-2 font-display text-[9rem] font-extrabold leading-none tracking-tighter" style={{ color: `${c}38` }}>{p.no}</span>
        <span className="relative self-start rounded-pill bg-white px-3 py-1 text-xs font-semibold">{p.status}</span><h2 className="mt-auto font-display text-3xl font-extrabold leading-tight tracking-tight">{p.title}</h2>
        <p className="mt-3">{p.summary}</p><p className="mt-4 text-sm font-semibold text-mute">{p.meta}</p></Link>); })}</div></section></>;
}
