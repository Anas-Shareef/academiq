import PageHero from "@/components/PageHero";
import Form from "@/components/Form";
import { meta } from "@/lib/site";
export const metadata = meta("Contact", "Contact AcademIQ.");
export default function Page() {
  return <><PageHero eyebrow="Contact" title="Let's start a conversation." sub="Contact email and social links: to be added." tone="#F47762" />
    <section className="py-16"><div className="wrap max-w-2xl"><Form submit="Send message" done="Thank you. Your message is noted." fields={[{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "topic", label: "Topic", type: "select", options: ["General enquiry", "Programmes", "Opportunities", "Volunteering"] }, { name: "msg", label: "Message", type: "textarea", required: true }]} /></div></section></>;
}
