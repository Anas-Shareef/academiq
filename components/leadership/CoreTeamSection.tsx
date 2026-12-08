import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";
import { CORE_TEAM, type TeamProfile } from "@/lib/leadership";

function TeamMemberCard({ p }: { p: TeamProfile }) {
  return (
    <article className="group flex h-full items-center gap-4 rounded-card border border-line bg-white p-3.5 pr-5 shadow-[0_1px_0_rgba(17,17,17,.04)] transition-shadow duration-card hover:shadow-[0_14px_36px_-18px_rgba(8,21,43,.25)]">
      <Avatar p={p} className="h-16 w-16 shrink-0 rounded-2xl" />
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase leading-snug tracking-[0.15em] text-brand-deep">
          {p.role}
        </p>
        <h3 className="mt-1 font-display text-lg font-bold leading-tight tracking-tight text-ink">
          {p.name}
        </h3>
      </div>
    </article>
  );
}

export default function CoreTeamSection() {
  return (
    <section id="team" className="scroll-mt-28 border-y border-line bg-offwhite py-20 md:py-28">
      <div className="wrap">
        <SectionHead eyebrow="Core team" title="The craft behind the platform." />
        <p className="mt-4 flex flex-wrap items-center gap-2 text-xs text-mute">
          <Badge tone="ink">PLACEHOLDER</Badge>
          <span>Portraits are neutral illustrations until approved team photographs are supplied.</span>
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_TEAM.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.06}>
              <TeamMemberCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
