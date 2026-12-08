import PageHero from "@/components/PageHero";
import Form from "@/components/Form";
import { meta } from "@/lib/site";
export const metadata = meta("Partner With Us", "Universities, colleges and organisations: collaborate with AcademIQ.");
const W = ["Student workshops", "Faculty development", "Expert talks", "Academic conferences", "Research collaborations", "Skill development", "Institutional training", "Interdisciplinary initiatives"];
export default function Page() {
  return <><PageHero eyebrow="Partner with us" title="Build the next programme with us." sub="For universities, colleges, schools and research and professional organisations." tone="#3157D5" />
    <section id="collaborate" className="scroll-mt-28 py-16"><div className="wrap"><h2 className="font-display text-2xl font-extrabold">Ways to collaborate</h2><ul className="mt-6 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">{W.map((w) => <li key={w} className="bg-white p-6 font-semibold">{w}</li>)}</ul></div></section>
    <section id="enquiry" className="scroll-mt-28 bg-white py-16"><div className="wrap max-w-2xl"><h2 className="mb-6 font-display text-2xl font-extrabold">Partnership enquiry</h2>
      <Form submit="Send enquiry" done="Thank you. We will be in touch." fields={[{ name: "org", label: "Organisation", required: true }, { name: "contact", label: "Contact name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "kind", label: "Collaboration type", type: "select", options: W }, { name: "msg", label: "Message", type: "textarea", required: true }]} /></div></section></>;
}
