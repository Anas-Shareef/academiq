import PageHero from "@/components/PageHero";
import Form from "@/components/Form";
import { meta } from "@/lib/site";
export const metadata = meta("Join the Community", "Join AcademIQ: newsletter, community and volunteering.");
export default function Page() {
  return <><PageHero eyebrow="Join" title="Join the network that moves with you." sub="WhatsApp, Instagram and LinkedIn links will be added once supplied." tone="#1769FF" />
    <section className="py-16"><div className="wrap max-w-2xl"><Form submit="Join AcademIQ" done="Welcome to AcademIQ." fields={[{ name: "name", label: "Full name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "role", label: "I am a", type: "select", options: ["Student", "Researcher", "Academic", "Professional", "Entrepreneur"] }, { name: "int", label: "Interests", type: "textarea" }]} /></div></section></>;
}
