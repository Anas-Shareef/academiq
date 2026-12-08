"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import FocusReveal from "./FocusReveal";
import Arrow from "./ui/Arrow";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
import Card from "./ui/Card";

const FIELDS = ["AI & Technology", "Science & Research", "Commerce", "Environment", "Education", "Entrepreneurship"];
// DEMONSTRATION DATA — not real opportunities.
const DEMO = [
  { cat: "Call for Papers", tone: "blue" as const, title: "Interdisciplinary Research Symposium", org: "Sample Institute", meta: "Closes in 12 days", pulse: "bg-brand-sky" },
  { cat: "Scholarship", tone: "lav" as const, title: "Global Graduate Fellowship", org: "Sample Foundation", meta: "Closing soon · 4 days", pulse: "bg-amber-500" },
  { cat: "Conference", tone: "line" as const, title: "International Conference on Applied AI", org: "Sample University", meta: "Open · Hybrid", pulse: "bg-emerald-500" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from("[data-nav]", { y: -40, opacity: 0, duration: 0.8 })
          .from("[data-fade]", { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.7)
          .from("[data-card]", { y: 50, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.6)
          .fromTo("[data-big] [data-arrow-shape]", { fill: "transparent", strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0.2)
          .to("[data-big] [data-arrow-shape]", { fill: "url(#aq-g)", duration: 0.8 }, 1.1);
        // idle: the arrow drifts along its own ↗ axis
        gsap.to("[data-big]", { x: 14, y: -14, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set("[data-big] [data-arrow-shape]", { fill: "url(#aq-g)" }); });
    }, root);
    return () => { ctx.revert(); mm.revert(); };
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden pb-24 pt-32 md:pt-40">
      <div className="axis-grid pointer-events-none absolute inset-0" aria-hidden />
      {/* Signature oversized gradient arrow — the only large gradient on the site */}
      <div data-big className="pointer-events-none absolute -right-24 top-16 w-[min(70vw,560px)] md:-right-10 md:top-20">
        <Arrow gradient style={{ strokeDasharray: 1 }} stroke="#1C6FC2" strokeWidth={0} className="w-full opacity-25" />
      </div>
      <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div data-fade><Badge tone="line"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />The Research Hub</Badge></div>
          <FocusReveal as="h1" text="Where knowledge meets opportunity." accent={["opportunity."]} className="mt-6 text-display font-extrabold" delay={0.5} />
          <p data-fade className="mt-8 max-w-xl text-lg leading-relaxed text-mute">Connecting curious minds, ambitious researchers and global opportunities through an interdisciplinary academic community.</p>
          <div data-fade className="mt-9 flex flex-wrap gap-3">
            <Button variant="primary" href="/opportunities">Explore Opportunities</Button>
            <Button variant="secondary" href="/programmes" arrow={false}>Explore Programmes</Button>
          </div>
          <p data-fade className="mt-6 text-sm text-mute">Community figures: <span className="rounded bg-lav px-1.5 py-0.5 text-xs font-semibold text-[#4B2FB8]">PLACEHOLDER — awaiting verified data</span></p>
          <ul data-fade className="mt-10 flex flex-wrap items-center gap-2" aria-label="Academic disciplines">
            {FIELDS.map((f, i) => (
              <li key={f}><span className={`inline-block rounded-pill border border-line bg-white px-4 py-2 text-sm font-medium transition-colors duration-micro hover:border-brand-sky hover:text-brand-deep`}>{f}</span></li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-5">
          <div className="space-y-4 lg:mt-24 lg:pl-6">
            {DEMO.map((o, i) => (
              <Card key={o.title} data-card className={i === 1 ? "lg:-ml-14" : i === 2 ? "lg:ml-6" : ""}>
                <div className="flex items-center justify-between"><Badge tone={o.tone}>{o.cat}</Badge><Badge tone="ink">DEMO</Badge></div>
                <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight">{o.title}</h3>
                <p className="mt-1 text-sm text-mute">{o.org}</p>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
                  <span className="flex items-center gap-2 font-medium"><span className={`h-2 w-2 animate-pulse rounded-full ${o.pulse}`} />{o.meta}</span>
                  <Arrow className="h-3.5 w-3.5 text-brand-deep" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
