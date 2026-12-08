"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Badge from "./ui/Badge";
import Arrow from "./ui/Arrow";
import { OPPS, CATS, FIELDS, COUNTRIES, ELIG, TONE, oppStatus, fmt } from "@/lib/site";
const sel = "rounded-pill border border-line bg-white px-4 py-2.5 text-sm outline-none focus:border-electric";
const Sel = ({ l, v, set, o }: { l: string; v: string; set: (x: string) => void; o: string[] }) => <label className="text-xs font-semibold text-mute">{l}<select className={`${sel} mt-1 block w-full`} value={v} onChange={(e) => set(e.target.value)}><option>All</option>{o.map((x) => <option key={x}>{x}</option>)}</select></label>;
export default function Board() {
  const init = useSearchParams()?.get("cat") || "All";
  const [q, setQ] = useState(""), [cat, setCat] = useState(init), [disc, setDisc] = useState("All"), [ct, setCt] = useState("All"), [el, setEl] = useState("All"), [sort, setSort] = useState("deadline"), [exp, setExp] = useState(false), [n, setN] = useState(6);
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return OPPS.filter((o) => (!k || `${o.title} ${o.org} ${o.disc} ${o.cat}`.toLowerCase().includes(k)) && (cat === "All" || o.cat === cat) && (disc === "All" || o.disc === disc) && (ct === "All" || o.country === ct) && (el === "All" || o.elig === el) && (exp || oppStatus(o.deadline) !== "Expired"))
      .sort((a, b) => (sort === "deadline" ? +new Date(a.deadline) - +new Date(b.deadline) : OPPS.indexOf(b) - OPPS.indexOf(a)));
  }, [q, cat, disc, ct, el, sort, exp]);
  const reset = () => { setQ(""); setCat("All"); setDisc("All"); setCt("All"); setEl("All"); setSort("deadline"); setExp(false); setN(6); };
  return (
    <div className="wrap py-14">
      <div className="rounded-card border border-line bg-white p-5">
        <label className="text-xs font-semibold text-mute">Search<input type="search" value={q} onChange={(e) => { setQ(e.target.value); setN(6); }} placeholder="Title, keyword or organiser" className={`${sel} mt-1 block w-full !rounded-xl`} /></label>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Sel l="Category" v={cat} set={setCat} o={CATS.map((c) => c[0])} /><Sel l="Discipline" v={disc} set={setDisc} o={FIELDS} /><Sel l="Country" v={ct} set={setCt} o={COUNTRIES} /><Sel l="Eligibility" v={el} set={setEl} o={ELIG} />
          <label className="text-xs font-semibold text-mute">Sort<select className={`${sel} mt-1 block w-full`} value={sort} onChange={(e) => setSort(e.target.value)}><option value="deadline">Deadline (soonest)</option><option value="latest">Latest added</option></select></label></div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={exp} onChange={(e) => setExp(e.target.checked)} />Include expired</label>
          <span aria-live="polite" className="text-mute"><b data-count className="text-ink">{list.length}</b> result{list.length === 1 ? "" : "s"} · <Badge tone="lav">DEMO RECORDS</Badge></span><button onClick={reset} className="font-semibold text-brand-deep hover:underline">Clear all</button></div></div>
      {list.length === 0 ? <div className="mt-10 rounded-card border border-dashed border-line p-12 text-center"><p className="font-display text-xl font-bold">No opportunities match.</p><button onClick={reset} className="mt-3 font-semibold text-brand-deep">Clear all filters</button></div> :
        <ul className="mt-8 border-t border-line">{list.slice(0, n).map((o) => { const s = oppStatus(o.deadline), c = TONE[CATS.find((x) => x[0] === o.cat)![1]]; return (
          <li key={o.slug}><Link data-opp href={`/opportunities/${o.slug}`} className="group grid items-center gap-3 border-b border-line py-6 transition-colors duration-card hover:bg-offwhite md:grid-cols-12 md:px-3">
            <span className="md:col-span-3"><span className="inline-block rounded-pill px-3 py-1 text-xs font-semibold" style={{ background: `${c}22`, color: "#08152B" }}>{o.cat}</span></span>
            <span className="md:col-span-5"><span className="block font-display text-xl font-bold tracking-tight">{o.title}</span><span className="text-sm text-mute">{o.org} · {o.country} · {o.disc}</span></span>
            <span className="text-sm font-medium md:col-span-3">{fmt(o.deadline)} <span suppressHydrationWarning className={`ml-1 ${s === "Expired" ? "text-mute" : s === "Closing soon" ? "text-amber-700" : "text-emerald-700"}`}>· {s}</span></span>
            <Arrow className="hidden h-4 w-4 justify-self-end text-brand-deep transition-transform duration-micro group-hover:-translate-y-1 group-hover:translate-x-1 md:block" /></Link></li>); })}</ul>}
      {list.length > n && <div className="mt-8 text-center"><button onClick={() => setN(n + 6)} className="rounded-pill border border-ink/20 px-6 py-3 font-semibold hover:bg-white">Load more ({list.length - n} remaining)</button></div>}
    </div>
  );
}
