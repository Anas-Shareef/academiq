"use client";
import { useState } from "react";
type F = { name: string; label: string; type?: "text" | "email" | "textarea" | "select"; options?: string[]; required?: boolean };
const cx = "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 outline-none transition-colors duration-micro focus:border-electric";
export default function Form({ fields, submit, done }: { fields: F[]; submit: string; done: string }) {
  const [err, setErr] = useState<Record<string, string>>({}), [st, setSt] = useState<"idle" | "sending" | "done">("idle");
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const d = new FormData(e.currentTarget), er: Record<string, string> = {};
    fields.forEach((f) => { const v = String(d.get(f.name) || "").trim();
      if (f.required && !v) er[f.name] = `${f.label} is required.`; else if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) er[f.name] = "Enter a valid email address."; });
    setErr(er); if (Object.keys(er).length) return; setSt("sending"); setTimeout(() => setSt("done"), 700);
  };
  if (st === "done") return <div role="status" className="rounded-card border border-emerald-500/40 bg-emerald-50 p-6"><p className="font-bold">{done}</p><p className="mt-1 text-sm text-mute">Demo mode: nothing was stored or sent yet.</p></div>;
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {fields.map((f) => (<div key={f.name}><label htmlFor={f.name} className="text-sm font-semibold">{f.label}{f.required && " *"}</label>
        {f.type === "textarea" ? <textarea id={f.name} name={f.name} rows={5} className={cx} aria-invalid={!!err[f.name]} /> :
          f.type === "select" ? <select id={f.name} name={f.name} className={cx}>{f.options?.map((o) => <option key={o}>{o}</option>)}</select> :
          <input id={f.name} name={f.name} type={f.type || "text"} className={cx} aria-invalid={!!err[f.name]} aria-describedby={err[f.name] ? `${f.name}-e` : undefined} />}
        {err[f.name] && <p id={`${f.name}-e`} role="alert" className="mt-1 text-sm font-medium text-rose-600">{err[f.name]}</p>}</div>))}
      <button disabled={st === "sending"} className="rounded-pill bg-electric px-7 py-3.5 font-semibold text-white transition-colors duration-micro hover:bg-brand-deep disabled:opacity-60">{st === "sending" ? "Sending…" : submit}</button>
    </form>
  );
}
