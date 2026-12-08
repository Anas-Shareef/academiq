import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";
import { COFOUNDERS, FOUNDER } from "@/lib/leadership";
import SpotlightPortrait from "./SpotlightPortrait";

export default function HomepageLeadershipPreview() {
  return (
    <section className="border-y border-line bg-white py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Leadership" title="The people behind AcademIQ." />
          <Reveal>
            <Button href="/about#leadership" variant="secondary">
              Meet Our Leadership
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:mt-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="grid h-full overflow-hidden rounded-card border border-line bg-ivory sm:grid-cols-2">
              <div className="relative aspect-[4/5]">
                <SpotlightPortrait
                  p={FOUNDER}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 560px"
                />
              </div>
              <div className="flex flex-col justify-end p-7 md:p-9">
                <Badge className="self-start">{FOUNDER.role}</Badge>
                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight">
                  {FOUNDER.name}
                </h3>
                <p className="mt-3 text-mute">{FOUNDER.bio}</p>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            {COFOUNDERS.map((c, i) => (
              <Reveal key={c.id} delay={0.1 + i * 0.08}>
                <article className="flex h-full items-center gap-5 rounded-card border border-line bg-ivory p-4 pr-6">
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl">
                    <SpotlightPortrait p={c} compact sizes="96px" />
                  </div>
                  <div>
                    <Badge tone="line">{c.role}</Badge>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight">{c.name}</h3>
                    {c.area && (
                      <p className="mt-1 text-sm font-medium text-brand-deep">{c.area}</p>
                    )}
                    <p className="mt-1 text-sm text-mute">{c.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
