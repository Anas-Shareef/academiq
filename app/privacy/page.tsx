import Prose from "@/components/Prose";
import { meta } from "@/lib/site";
export const metadata = meta("Privacy Policy", "DRAFT privacy policy pending AcademIQ approval.");
export default function Page() { return <Prose eyebrow="Legal · DRAFT" title="Privacy Policy" sub="Draft structure only. This must be reviewed and approved by AcademIQ before publication."
  sections={["Forms and enquiries", "Programme registrations", "Newsletter subscriptions", "Opportunity submissions", "Future user accounts"].map((h) => ({ h, p: "Placeholder: explain what is collected, why, how long it is kept, who sees it, and how people can access or delete it." }))} />; }
