import PageHero from "./PageHero";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
type B = { h: string; p?: string; list?: string[] };
export default function Detail({ eyebrow, title, sub, badge, tone, blocks, cta, related }: { eyebrow: string; title: string; sub?: string; badge?: string; tone?: string; blocks: B[]; cta: { label: string; href: string }; related: { label: string; href: string }[] }) {
  return (<>
    <PageHero eyebrow={eyebrow} title={title} sub={sub} tone={tone}>{badge && <Badge tone="ink">{badge}</Badge>}</PageHero>
    <section className="py-16 md:py-20"><div className="wrap grid gap-12 lg:grid-cols-12">
      <div className="space-y-12 lg:col-span-8">{blocks.map((b) => <div key={b.h}><h2 className="font-display text-2xl font-extrabold tracking-tight">{b.h}</h2>
        {b.p && <p className="mt-3 max-w-2xl text-mute">{b.p}</p>}
        {b.list && <ul className="mt-4 divide-y divide-line border-y border-line">{b.list.map((i) => <li key={i} className="py-3">{i}</li>)}</ul>}</div>)}</div>
      <aside className="lg:col-span-4"><div className="sticky top-28 rounded-card border border-line bg-white p-6"><Button href={cta.href} className="w-full justify-center">{cta.label}</Button>
        <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.15em] text-mute">Related</h3>
        <ul className="mt-3 space-y-2">{related.map((r) => <li key={r.href}><a href={r.href} className="font-medium text-brand-deep hover:underline">{r.label}</a></li>)}</ul></div></aside>
    </div></section></>);
}
