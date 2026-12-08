import { notFound } from "next/navigation";
import Detail from "@/components/Detail";
import { FIELDS, OPPS, slug, meta } from "@/lib/site";
type P = { params: { slug: string } };
export const generateStaticParams = () => FIELDS.map((f) => ({ slug: slug(f) }));
export function generateMetadata({ params }: P) { const f = FIELDS.find((x) => slug(x) === params.slug); return f ? meta(f, `${f} at AcademIQ: communities, programmes, research and opportunities.`) : {}; }
export default function Page({ params }: P) {
  const f = FIELDS.find((x) => slug(x) === params.slug); if (!f) notFound();
  const rel = OPPS.filter((o) => o.disc === f);
  return <Detail eyebrow="Field" title={f} sub="A growing home for people and work in this field." tone="#12BFEA"
    blocks={[{ h: "Growing here", list: ["Communities: coming soon", "Programmes: coming soon", "Research initiatives: coming soon", "Experts: coming soon", "Events: coming soon"] }, { h: "Sample opportunities (demo)", list: rel.length ? rel.map((o) => o.title) : ["None yet"] }]}
    cta={{ label: "Browse opportunities", href: "/opportunities" }} related={FIELDS.filter((x) => x !== f).slice(0, 4).map((x) => ({ label: x, href: `/fields/${slug(x)}` }))} />;
}
