import PageHero from "@/components/PageHero";
import Link from "next/link";
import { FIELDS, slug, meta } from "@/lib/site";
export const metadata = meta("Academic & Professional Fields", "Nine interdisciplinary fields connected through AcademIQ.");
export default function Page() {
  return <><PageHero eyebrow="Fields" title="Nine fields. One conversation." tone="#12BFEA" /><section className="bg-navy py-16"><div className="wrap grid sm:grid-cols-2 lg:grid-cols-3">
    {FIELDS.map((f, i) => <Link key={f} href={`/fields/${slug(f)}`} className="border-b border-white/15 py-8 pr-6 font-display text-2xl font-bold text-white transition-colors duration-card hover:text-aqua"><span className="mr-3 text-xs text-aqua">0{i + 1}</span>{f}</Link>)}</div></section></>;
}
