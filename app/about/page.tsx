import Prose from "@/components/Prose";
import LeadershipSection from "@/components/leadership/LeadershipSection";
import CoreTeamSection from "@/components/leadership/CoreTeamSection";
import { meta } from "@/lib/site";
export const metadata = meta("About", "AcademIQ is an interdisciplinary academic and professional network that began in July 2025.");
export default function Page() {
  return <Prose eyebrow="About AcademIQ" title="Connecting minds. Creating opportunities." sub="An emerging global network for students, researchers, academics, professionals and institutions."
    sections={[{ id: "story", h: "Our story", p: "AcademIQ began in July 2025 as an interdisciplinary academic and professional network. A fuller story and milestones will be added once supplied by the team." },
      { id: "mission", h: "Mission and vision", p: "Vision: an interconnected global academic ecosystem where people and institutions discover knowledge, collaborate across disciplines and access meaningful opportunities. Mission: to connect people, knowledge, research and opportunities through accessible programmes, collaboration and professional development." },
      { h: "Values (placeholder)", p: "Core values will be confirmed by AcademIQ before publication." }]}>
    <LeadershipSection /><CoreTeamSection /></Prose>;
}
