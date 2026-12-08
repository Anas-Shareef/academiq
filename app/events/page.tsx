import PageHero from "@/components/PageHero";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { EVENTS, meta } from "@/lib/site";
export const metadata = meta("Events", "Upcoming events, expert talks and past sessions.");
const Row = ({ e }: { e: (typeof EVENTS)[number] }) => <li><Link href={`/events/${e.slug}`} className="grid gap-2 border-b border-line py-6 transition-colors duration-card hover:bg-offwhite md:grid-cols-12 md:px-3"><span className="text-sm font-bold text-teal-700 md:col-span-3">{e.date}</span><span className="md:col-span-7"><b className="font-display text-xl">{e.title}</b><span className="block text-mute">{e.summary}</span></span><span className="md:col-span-2 md:text-right"><Badge tone="line">{e.status}</Badge></span></Link></li>;
export default function Page() {
  return <><PageHero eyebrow="Events" title="Talks, workshops and community sessions." sub="No confirmed dates or speakers yet. Entries are demonstration placeholders." tone="#0D9488" />
    <section className="py-16"><div className="wrap"><h2 className="font-display text-2xl font-extrabold">Upcoming</h2><ul className="mt-4 border-t border-line">{EVENTS.filter((e) => e.status !== "Completed").map((e) => <Row key={e.slug} e={e} />)}</ul>
      <h2 id="past" className="mt-16 scroll-mt-28 font-display text-2xl font-extrabold">Past events</h2><ul className="mt-4 border-t border-line">{EVENTS.filter((e) => e.status === "Completed").map((e) => <Row key={e.slug} e={e} />)}</ul></div></section></>;
}
