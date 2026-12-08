"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Arrow from "./ui/Arrow";
import { MENU } from "@/lib/site";
const spring = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const;
const V = { enter: (d: number) => ({ opacity: 0, x: 28 * d, filter: "blur(8px)" }), center: { opacity: 1, x: 0, filter: "blur(0px)" }, exit: (d: number) => ({ opacity: 0, x: -28 * d, filter: "blur(8px)" }) };
const Logo = () => <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-white" aria-label="AcademIQ home"><Arrow gradient className="h-5 w-5" />AcademIQ</Link>;

export default function MorphNavbar() {
  const [open, setOpen] = useState<number | null>(null), [mob, setMob] = useState(false), [acc, setAcc] = useState<number | null>(null), [h, setH] = useState(0);
  const shell = useRef<HTMLElement>(null), panel = useRef<HTMLDivElement>(null), dir = useRef(1), path = usePathname(), reduce = useReducedMotion();
  const act = (i: number | null) => { if (i !== null && open !== null) dir.current = i > open ? 1 : -1; setOpen(i); };
  useEffect(() => {
    const out = (e: MouseEvent) => { if (shell.current && !shell.current.contains(e.target as Node)) setOpen(null); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMob(false); } };
    const ro = new ResizeObserver(([e]) => setH(e.contentRect.height)); if (panel.current) ro.observe(panel.current);
    addEventListener("mousedown", out); addEventListener("keydown", key);
    return () => { removeEventListener("mousedown", out); removeEventListener("keydown", key); ro.disconnect(); };
  }, []);
  useEffect(() => { setOpen(null); setMob(false); }, [path]);
  useEffect(() => { document.body.style.overflow = mob ? "hidden" : ""; }, [mob]);
  const m = open !== null ? MENU[open] : null;
  return (
    <div className="fixed inset-x-0 top-3 z-[60] px-4">
      <motion.header ref={shell} data-nav initial={false} animate={{ height: 56 + h }} transition={reduce ? { duration: 0 } : spring}
        onMouseLeave={() => act(null)} className="mx-auto max-w-[1120px] overflow-hidden rounded-[28px] bg-navy text-white shadow-[0_20px_50px_-20px_rgba(8,21,43,.7)]">
        <div className="flex h-14 items-center justify-between pl-6 pr-2">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            <Link href="/" onMouseEnter={() => act(null)} className={`rounded-pill px-3.5 py-2 text-sm font-medium transition-colors duration-micro ${path === "/" ? "text-white" : "text-white/70 hover:text-white"}`}>Home</Link>
            {MENU.map((it, i) => (
              <button key={it.label} data-nav-item aria-expanded={open === i} aria-controls="mn-panel" onMouseEnter={() => act(i)} onClick={() => act(open === i ? null : i)}
                className={`relative rounded-pill px-3.5 py-2 text-sm font-medium transition-colors duration-micro ${open === i || path.startsWith(it.href) ? "text-white" : "text-white/70 hover:text-white"}`}>
                {open === i && <motion.span layoutId="mn-ind" transition={spring} className="absolute inset-0 rounded-pill bg-white/10" />}
                <span className="relative">{it.label}</span>
              </button>
            ))}
          </nav>
          <Link href="/join" className="group hidden items-center gap-2 rounded-pill bg-electric px-5 py-2.5 text-sm font-semibold transition-colors duration-micro hover:bg-white hover:text-navy lg:inline-flex">Join AcademIQ<Arrow className="h-3 w-3 transition-transform duration-micro group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
          <button onClick={() => setMob(!mob)} aria-expanded={mob} aria-label="Toggle menu" className="h-11 w-11 rounded-pill border border-white/20 text-lg lg:hidden">{mob ? "✕" : "☰"}</button>
        </div>
        <div ref={panel} id="mn-panel" className="relative hidden lg:block">
          <AnimatePresence mode="popLayout" custom={dir.current} initial={false}>
            {m && (
              <motion.div key={m.label} custom={dir.current} variants={V} initial="enter" animate="center" exit="exit" transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 gap-8 border-t border-white/10 p-8">
                <div className="col-span-4"><p className="text-xs font-bold uppercase tracking-[0.18em] text-aqua">{m.label}</p><p className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight">{m.blurb}</p>
                  <Link href={m.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-aqua">View all<Arrow className="h-3 w-3" /></Link>
                  <div aria-hidden className="mt-6 flex gap-2">{["#1769FF", "#12BFEA", "#8B5CF6"].map((c) => <span key={c} className="flex h-14 w-14 items-center justify-center rounded-xl" style={{ background: `${c}33` }}><Arrow className="h-4 w-4" style={{ color: c }} /></span>)}</div></div>
                <ul className={`col-span-8 grid content-start gap-x-6 ${m.items.length > 4 ? "grid-cols-2" : "grid-cols-1"}`}>
                  {m.items.map((x) => <li key={x.href}><Link href={x.href} className="group flex items-center justify-between rounded-xl px-3 py-3 text-[15px] text-white/85 transition-colors duration-micro hover:bg-white/10 hover:text-white">{x.label}<Arrow className="h-3 w-3 opacity-0 transition-all duration-micro group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" /></Link></li>)}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
      <AnimatePresence>
        {mob && (
          <motion.div id="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 -z-10 overflow-y-auto bg-navy px-6 pb-10 pt-24 text-white lg:hidden">
            {MENU.map((g, i) => (
              <div key={g.label} className="border-b border-white/10">
                <button aria-expanded={acc === i} onClick={() => setAcc(acc === i ? null : i)} className="flex w-full items-center justify-between py-4 font-display text-2xl font-bold">{g.label}<span className="text-aqua">{acc === i ? "−" : "+"}</span></button>
                <AnimatePresence initial={false}>{acc === i && <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {g.items.map((x) => <li key={x.href}><Link href={x.href} className="block py-2.5 pl-2 text-white/80">{x.label}</Link></li>)}</motion.ul>}</AnimatePresence>
              </div>
            ))}
            <Link href="/join" className="mt-8 flex justify-center rounded-pill bg-electric py-4 font-semibold">Join AcademIQ</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
