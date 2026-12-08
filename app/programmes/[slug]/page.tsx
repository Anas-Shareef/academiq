import { notFound } from "next/navigation";
import Detail from "@/components/Detail";
import { PROGRAMMES, TONE, meta } from "@/lib/site";
type P = { params: { slug: string } };
export const generateStaticParams = () => PROGRAMMES.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: P) { const p = PROGRAMMES.find((x) => x.slug === params.slug); return p ? meta(p.title, p.summary) : {}; }
export default function Page({ params }: P) {
  const p = PROGRAMMES.find((x) => x.slug === params.slug); if (!p) notFound();
  return <Detail eyebrow={`Programme ${p.no}`} title={p.title} sub={p.summary} badge={`${p.status} · ${p.meta}`} tone={TONE[p.tone]}
    blocks={[{ h: "Overview", p: p.summary }, { h: "Learning outcomes", list: p.outcomes }, { h: "Programme structure", list: p.structure }, { h: "Instructors and speakers", p: "To be announced." }]}
    cta={{ label: p.cta, href: "/contact" }} related={PROGRAMMES.filter((x) => x.slug !== p.slug).map((x) => ({ label: x.title, href: `/programmes/${x.slug}` }))} />;
}
