// ALL CONTENT BELOW IS DEMO/PLACEHOLDER unless marked verified. Replace here — no JSX edits needed.
export type Profile = { id: string; name: string; role: string; bio: string; variant: number; photo?: string };
// To use a real photo: put it in /public/team/ and set photo: "/team/founder.jpg"
export const founder: Profile = { id: "founder", name: "Founder Name", role: "Founder", variant: 0, bio: "Placeholder: a short line on the founder's background, the idea behind AcademIQ and the community they want to build." };
export const cofounders: Profile[] = [
  { id: "co1", name: "Co-founder Name 01", role: "Co-founder", variant: 1, bio: "Placeholder: focus area and contribution to AcademIQ's programmes." },
  { id: "co2", name: "Co-founder Name 02", role: "Co-founder", variant: 2, bio: "Placeholder: focus area and contribution to AcademIQ's partnerships." },
];
export const coreTeam: Profile[] = [
  { id: "design", name: "Designer Name", role: "Graphic Designer", variant: 3, bio: "Placeholder: shapes AcademIQ's visual identity and publications." },
  { id: "dev", name: "Developer Name", role: "Website Developer", variant: 4, bio: "Placeholder: builds and maintains the AcademIQ platform." },
];
// Verified from the brief: origin July 2025, 8 areas of interest, 3 programme tracks. No audience numbers invented.
export const stats = [
  { v: "Jul 2025", l: "Where AcademIQ began" }, { v: "8", l: "Areas of interest" },
  { v: "3", l: "Programme tracks" }, { v: "Open", l: "To institutions worldwide" },
];
export const programmes = [
  { t: "Workshop on Critical Thinking", d: "Structured sessions on reasoning, argument and evidence for students and early researchers.", m: "Batch 01 · Batch 02", s: "Ongoing", tone: "blue" as const },
  { t: "Expert Talks", d: "Conversations with academics and professionals across disciplines, released episode by episode.", m: "Episodes 01–03", s: "Ongoing", tone: "blue" as const },
  { t: "Scholarship & PhD Mentorship", d: "Guidance on funding, applications and doctoral pathways. Join the waitlist to hear first.", m: "Waitlist opening", s: "Coming Soon", tone: "lav" as const },
];
export const opportunities = [
  { c: "Call for Papers", t: "Interdisciplinary Research Symposium", o: "Sample Institute", loc: "Online", dl: "Deadline: 15 Jan 2027" },
  { c: "Scholarship", t: "Global Graduate Scholarship", o: "Sample Foundation", loc: "Europe", dl: "Deadline: 28 Feb 2027" },
  { c: "Conference", t: "International Conference on Applied AI", o: "Sample University", loc: "Hybrid", dl: "Deadline: 10 Mar 2027" },
  { c: "Fellowship", t: "Early-Career Research Fellowship", o: "Sample Research Council", loc: "Asia", dl: "Deadline: 30 Apr 2027" },
];
export const events = [
  { d: "DATE TBA", t: "Expert Talk — Episode 04", x: "A live conversation with an invited expert. Speaker to be announced.", s: "Upcoming" },
  { d: "DATE TBA", t: "Critical Thinking Workshop — Batch 03", x: "Next cohort of the workshop. Registration details to follow.", s: "Upcoming" },
  { d: "DATE TBA", t: "Research Writing Session", x: "A practical session on academic writing. Format to be confirmed.", s: "Upcoming" },
];
export const fields = ["Science & Research", "Commerce & Business", "AI & Technology", "Engineering", "Social Sciences", "Humanities", "Education", "Environment & Sustainability", "Entrepreneurship & Innovation"];
