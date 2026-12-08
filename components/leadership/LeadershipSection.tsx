import Badge from "../ui/Badge";
import SectionHead from "../ui/SectionHead";
import { LEADERSHIP } from "@/lib/leadership";
import SpotlightCarousel from "./SpotlightCarousel";

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="scroll-mt-28 overflow-hidden border-y border-line bg-white py-24 md:py-32"
    >
      <div className="wrap">
        <SectionHead
          eyebrow="Leadership"
          title="The people behind AcademIQ."
          sub="The founder and co-founders guiding AcademIQ's vision, strategy and operations."
        />
        <p className="mt-5 flex flex-wrap items-center gap-2 text-xs text-mute">
          <Badge tone="ink">PLACEHOLDER</Badge>
          <span>Portraits are neutral illustrations; role descriptions are provisional until approved biographies are supplied.</span>
        </p>

        <div className="mt-10 md:mt-14">
          <SpotlightCarousel people={LEADERSHIP} />
        </div>
      </div>
    </section>
  );
}
