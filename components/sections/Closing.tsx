import Button from "../ui/Button";
import Arrow from "../ui/Arrow";
import Reveal from "../ui/Reveal";

export function CTAs() {
  return <section className="pb-24"><div className="wrap grid gap-5 lg:grid-cols-2">
    <Reveal><div className="flex h-full flex-col justify-between rounded-card border border-line bg-white p-9 md:p-12"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">Institutions</p>
      <h2 className="h2 mt-4 !text-4xl">Partner with AcademIQ.</h2><p className="mt-4 max-w-md text-mute">Universities, colleges and research organisations: co-host workshops, talks and academic programmes with us.</p></div>
      <Button className="mt-10 self-start" variant="dark" href="/partner">Partner with us</Button></div></Reveal>
    <Reveal delay={0.1}><div className="relative flex h-full flex-col justify-between overflow-hidden rounded-card bg-brand-deep p-9 text-white md:p-12"><Arrow className="absolute -right-6 -top-6 h-56 w-56 text-white/10" />
      <div className="relative"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan">Community</p><h2 className="h2 mt-4 !text-4xl">Join the network.</h2>
        <p className="mt-4 max-w-md text-white/75">Students, researchers and professionals: get opportunities, programmes and events in your corner of the world.</p></div>
      <a href="/join" className="group relative mt-10 inline-flex items-center gap-2.5 self-start rounded-pill bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors duration-micro hover:bg-ivory">Join AcademIQ<Arrow className="h-3 w-3 transition-transform duration-micro group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a></div></Reveal></div></section>;
}

export function Footer() {
  const HREF: Record<string, string> = { About: "/about", Programmes: "/programmes", Opportunities: "/opportunities", Events: "/events", "Partner With Us": "/partner", Contact: "/contact", Community: "/join", Newsletter: "/join" };
  const cols: [string, string[]][] = [["Explore", ["About", "Programmes", "Opportunities", "Events"]], ["Connect", ["Partner With Us", "Contact", "Community", "Newsletter"]]];
  return <footer className="border-t border-line bg-white"><div className="wrap grid gap-10 py-14 md:grid-cols-12">
    <div className="md:col-span-5"><p className="flex items-center gap-2 font-display text-xl font-extrabold"><Arrow gradient className="h-6 w-6" />AcademIQ</p><p className="mt-3 max-w-xs text-mute">The Research Hub. Connecting minds. Creating opportunities.</p></div>
    {cols.map(([h, ls]) => <div key={h} className="md:col-span-2"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">{h}</p><ul className="mt-4 space-y-2.5">{ls.map((l) => <li key={l}><a href={HREF[l]} className="text-mute transition-colors duration-micro hover:text-ink">{l}</a></li>)}</ul></div>)}
    <div className="md:col-span-3"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-deep">Contact</p><p className="mt-4 text-mute">Email, phone and social links: <span className="rounded bg-lav px-1.5 py-0.5 text-xs font-semibold text-[#4B2FB8]">TO BE ADDED</span></p></div></div>
    <div className="border-t border-line"><div className="wrap flex flex-wrap justify-between gap-3 py-5 text-sm text-mute"><span>© 2026 AcademIQ</span><span className="flex gap-5"><a href="/privacy" className="hover:text-ink">Privacy Policy</a><a href="/terms" className="hover:text-ink">Terms</a></span></div></div></footer>;
}
