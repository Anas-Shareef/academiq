import clsx from "clsx";
import Arrow from "./Arrow";
type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "secondary" | "dark"; arrow?: boolean };
const V = {
  primary: "bg-brand-deep text-white hover:bg-brand-royal",
  dark: "bg-ink text-white hover:bg-navy",
  secondary: "border border-ink/20 text-ink hover:border-ink hover:bg-white",
};
export default function Button({ variant = "primary", arrow = true, className, children, ...p }: Props) {
  return (
    <a className={clsx("group inline-flex items-center gap-2.5 rounded-pill px-6 py-3.5 text-[15px] font-semibold transition-colors duration-micro", V[variant], className)} {...p}>
      {children}
      {arrow && <span className="relative block h-3 w-3 overflow-hidden">
        <Arrow className="absolute inset-0 h-3 w-3 transition-transform duration-micro ease-out group-hover:-translate-y-4 group-hover:translate-x-4" />
        <Arrow className="absolute inset-0 h-3 w-3 -translate-x-4 translate-y-4 transition-transform duration-micro ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>}
    </a>
  );
}
