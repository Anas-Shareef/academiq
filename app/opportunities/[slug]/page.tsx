import { notFound } from "next/navigation";
import Detail from "@/components/Detail";
import { OPPS, TONE, CATS, oppStatus, fmt, meta } from "@/lib/site";
type P = { params: { slug: string } };
export const generateStaticParams = () => OPPS.map((o) => ({ slug: o.slug }));
export function generateMetadata({ params }: P) { const o = OPPS.find((x) => x.slug === params.slug); return o ? meta(o.title, o.summary) : {}; }
export default function Page({ params }: P) {
  const o = OPPS.find((x) => x.slug === params.slug); if (!o) notFound();
  const rel = OPPS.filter((x) => x.slug !== o.slug && (x.cat === o.cat || x.disc === o.disc)).slice(0, 3);
  return <Detail eyebrow={`${o.cat} · ${o.org}`} title={o.title} sub={`${o.country} · ${o.disc}`} badge={`DEMO · ${oppStatus(o.deadline)}`} tone={TONE[CATS.find((c) => c[0] === o.cat)![1]]}
    blocks={[{ h: "Overview", p: o.summary }, { h: "Eligibility", p: o.elig }, { h: "Benefits and funding", p: "To be added from the official provider." }, { h: "Application deadline", p: `${fmt(o.deadline)} (${oppStatus(o.deadline)})` },
      { h: "Required documents", list: ["To be confirmed from the official source"] }, { h: "Application procedure", list: ["Read the provider's official call", "Prepare the required documents", "Apply on the provider's own site"] },
      { h: "Source and verification", p: "This is an AcademIQ listing, not the provider's own page. Official source URL: not yet supplied. Last verified: not verified (demonstration record)." }]}
    cta={{ label: "Official application (not available in demo)", href: "#" }} related={rel.map((r) => ({ label: r.title, href: `/opportunities/${r.slug}` }))} />;
}
