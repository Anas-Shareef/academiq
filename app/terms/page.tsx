import Prose from "@/components/Prose";
import { meta } from "@/lib/site";
export const metadata = meta("Terms & Conditions", "DRAFT terms pending AcademIQ approval.");
export default function Page() { return <Prose eyebrow="Legal · DRAFT" title="Terms & Conditions" sub="Draft structure only. Pending review and approval by AcademIQ."
  sections={["Use of the website", "Opportunity listings and third-party providers", "Submissions", "Limitation of liability"].map((h) => ({ h, p: "Placeholder text to be written and approved by AcademIQ." }))} />; }
