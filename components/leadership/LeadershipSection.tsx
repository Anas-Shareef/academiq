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

        <div className="mt-10 md:mt-14">
          <SpotlightCarousel people={LEADERSHIP} />
        </div>
      </div>
    </section>
  );
}
