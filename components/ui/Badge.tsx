import clsx from "clsx";
const T = { blue: "bg-brand-sky/15 text-brand-deep", lav: "bg-lav text-[#4B2FB8]", ink: "bg-ink text-white", amber: "bg-amber-100 text-amber-800", line: "border border-line bg-white text-ink" };
export default function Badge({ tone = "blue", className, children }: { tone?: keyof typeof T; className?: string; children: React.ReactNode }) {
  return <span className={clsx("inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold tracking-wide", T[tone], className)}>{children}</span>;
}
