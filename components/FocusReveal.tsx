"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
type P = { text: string; as?: "h1" | "h2" | "h3"; className?: string; accent?: string[]; accentClass?: string; blur?: number; duration?: number; delay?: number; once?: boolean };
/** Camera-focus heading: a frame measures each word, glides word to word and pulls it into focus. */
export default function FocusReveal({ text, as = "h2", className = "", accent = [], accentClass = "text-electric", blur = 10, duration = 0.5, delay = 0.15, once = true }: P) {
  const root = useRef<HTMLElement>(null), frame = useRef<HTMLSpanElement>(null);
  const Tag = as as any;
  useIso(() => {
    const el = root.current, fr = frame.current;
    if (!el || !fr || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ws = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let tl: gsap.core.Timeline | null = null, started = false, done = false, t: number;
    const build = () => {
      tl?.kill(); done = false;
      gsap.set(ws, { filter: `blur(${blur}px)`, opacity: 0.55 });
      const r = ws.map((w) => ({ x: w.offsetLeft - 6, y: w.offsetTop - 2, width: w.offsetWidth + 12, height: w.offsetHeight + 4 })); // measured, never hardcoded
      tl = gsap.timeline({ paused: true, delay, onComplete: () => { done = true; gsap.set(ws, { clearProps: "filter,opacity" }); } });
      tl.set(fr, { ...r[0], opacity: 0 }).to(fr, { opacity: 1, duration: 0.25 });
      r.forEach((b, i) => {
        tl!.to(fr, { ...b, duration, ease: "power3.inOut" }, i ? ">-0.08" : "<");
        tl!.to(ws[i], { filter: "blur(0px)", opacity: 1, duration: duration * 0.9, ease: "power2.out" }, "<+0.1");
      });
      tl.to(fr, { opacity: 0, duration: 0.3 });
    };
    build();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting || (once && started)) return;
      started = true; if (done) build(); tl?.play(0);
    }), { threshold: 0.4 });
    io.observe(el);
    const redo = () => { clearTimeout(t); t = window.setTimeout(() => { if (done) return; const run = started; build(); if (run) tl?.play(0); }, 150); };
    const ro = new ResizeObserver(redo); ro.observe(el);
    document.fonts?.ready.then(redo);
    return () => { clearTimeout(t); io.disconnect(); ro.disconnect(); tl?.kill(); gsap.set(ws, { clearProps: "filter,opacity" }); };
  }, [text, blur, duration, delay, once]);
  return (
    <Tag ref={root} className={`relative ${className}`}>
      {text.split(" ").map((w, i, a) => (
        <span key={i}><span data-w className={`inline-block ${accent.some((x) => w.startsWith(x)) ? accentClass : ""}`}>{w}</span>{i < a.length - 1 && " "}</span>
      ))}
      <span ref={frame} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-lg border-[1.5px] border-electric bg-electric/5 opacity-0" />
    </Tag>
  );
}
