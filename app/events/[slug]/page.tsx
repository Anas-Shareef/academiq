import { notFound } from "next/navigation";
import Detail from "@/components/Detail";
import { EVENTS, meta } from "@/lib/site";
type P = { params: { slug: string } };
export const generateStaticParams = () => EVENTS.map((e) => ({ slug: e.slug }));
export function generateMetadata({ params }: P) { const e = EVENTS.find((x) => x.slug === params.slug); return e ? meta(e.title, e.summary) : {}; }
export default function Page({ params }: P) {
  const e = EVENTS.find((x) => x.slug === params.slug); if (!e) notFound();
  return <Detail eyebrow="Event" title={e.title} sub={e.date} badge={e.status} tone="#0D9488" blocks={[{ h: "About this event", p: e.summary }, { h: "Speakers", p: "To be announced." }, { h: "Registration", p: "Registration details will appear here once confirmed." }]}
    cta={{ label: "Ask about this event", href: "/contact" }} related={EVENTS.filter((x) => x.slug !== e.slug).map((x) => ({ label: x.title, href: `/events/${x.slug}` }))} />;
}
