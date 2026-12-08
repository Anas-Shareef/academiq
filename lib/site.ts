export const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
export const meta = (t: string, d: string) => ({ title: t, description: d, openGraph: { title: `${t} — AcademIQ`, description: d } });
export const TONE: Record<string, string> = { indigo: "#6366F1", teal: "#0D9488", violet: "#8B5CF6", emerald: "#10B981", coral: "#F47762", amber: "#F59E0B", blue: "#1769FF" };
export const FIELDS = ["Science & Research", "AI & Technology", "Commerce & Business", "Engineering", "Information Technology", "Humanities", "Social Sciences", "Education", "Environment & Sustainability"];
export const PROGRAMMES = [
  { slug: "critical-thinking", no: "01", title: "Workshop on Critical Thinking", status: "Ongoing", meta: "Batch 01 · Batch 02", tone: "indigo", cta: "Register interest", summary: "Structured sessions on reasoning, argument and evidence for students and early researchers.", outcomes: ["Evaluate arguments and evidence", "Spot common reasoning errors", "Apply structured thinking to research questions"], structure: ["Batch 01: completed cohort (details to be confirmed)", "Batch 02: cohort details to be confirmed", "Format, schedule and instructors: to be confirmed"] },
  { slug: "expert-talks", no: "02", title: "Expert Talks", status: "Ongoing", meta: "Episodes 01 · 02 · 03", tone: "teal", cta: "Get episode alerts", summary: "Conversations with academics and professionals, released episode by episode.", outcomes: ["Hear how experts frame problems in their field", "Discover careers and research paths", "Ask questions in a live format"], structure: ["Episode 01–03: recordings where available", "Next episode: speaker and date to be announced", "Format: talk plus Q&A (to be confirmed)"] },
  { slug: "scholarship-phd-mentorship", no: "03", title: "Scholarship & PhD Mentorship", status: "Coming Soon", meta: "Waitlist opening", tone: "violet", cta: "Join the waitlist", summary: "Guidance on funding, applications and doctoral pathways. Join the waitlist to hear first.", outcomes: ["Understand scholarship and PhD routes", "Prepare stronger applications", "Receive individual mentorship"], structure: ["Programme design in progress", "Mentor details to be announced", "Waitlist members are notified first"] },
];
export const EVENTS = [
  { slug: "expert-talk-episode-04", title: "Expert Talk — Episode 04", status: "Upcoming", date: "Date to be announced", summary: "A live conversation with an invited expert. Speaker to be announced." },
  { slug: "critical-thinking-batch-03", title: "Critical Thinking Workshop — Batch 03", status: "Upcoming", date: "Date to be announced", summary: "Next cohort of the workshop. Registration details to follow." },
  { slug: "expert-talks-episodes-01-03", title: "Expert Talks — Episodes 01–03", status: "Completed", date: "Past sessions", summary: "Earlier talks. Recordings will be linked here where available." },
];
export const CATS: [string, string][] = [["Calls for Papers", "violet"], ["Scholarships", "emerald"], ["Conferences", "coral"], ["Fellowships", "amber"], ["Research Opportunities", "teal"], ["Internships", "blue"], ["Grants", "indigo"], ["Competitions", "coral"], ["Workshops", "teal"], ["Summer Schools", "amber"]];
export const ELIG = ["Students", "Early-career researchers", "Professionals", "Open to all"];
const o = (cat: string, title: string, org: string, country: string, disc: string, elig: string, deadline: string) => ({ slug: slug(title), cat, title, org, country, disc, elig, deadline,
  summary: `DEMO: a sample ${cat.toLowerCase()} listing in ${disc}. Replace with verified details before publishing.` });
// DEMONSTRATION RECORDS ONLY — not real opportunities. Shape is ready for a future admin/database.
export const OPPS = [
  o("Calls for Papers", "Interdisciplinary Research Symposium", "Sample Institute", "Online", "Science & Research", "Open to all", "2027-01-15"),
  o("Scholarships", "Global Graduate Scholarship", "Sample Foundation", "Germany", "Engineering", "Students", "2027-02-28"),
  o("Conferences", "International Conference on Applied AI", "Sample University", "Singapore", "AI & Technology", "Open to all", "2027-03-10"),
  o("Fellowships", "Early-Career Research Fellowship", "Sample Research Council", "India", "Social Sciences", "Early-career researchers", "2027-04-30"),
  o("Research Opportunities", "Collaborative Research Placement", "Sample Lab", "Canada", "Environment & Sustainability", "Early-career researchers", "2027-05-15"),
  o("Internships", "Data Policy Internship", "Sample Think Tank", "Kenya", "Social Sciences", "Students", "2027-01-31"),
  o("Grants", "Open Education Innovation Grant", "Sample Trust", "Online", "Education", "Professionals", "2027-06-01"),
  o("Competitions", "Student Business Case Competition", "Sample Business School", "Brazil", "Commerce & Business", "Students", "2026-10-01"),
  o("Workshops", "Research Methods Workshop", "Sample Academy", "Online", "Humanities", "Open to all", "2026-12-20"),
  o("Summer Schools", "Computational Science Summer School", "Sample Institute", "Germany", "Information Technology", "Students", "2027-04-05"),
  o("Scholarships", "Sustainability Leaders Scholarship", "Sample Foundation", "Canada", "Environment & Sustainability", "Students", "2027-03-01"),
  o("Calls for Papers", "Journal Special Issue on Digital Humanities", "Sample Press", "Online", "Humanities", "Open to all", "2027-02-10"),
];
export const COUNTRIES = Array.from(new Set(OPPS.map((x) => x.country))).sort();
export const oppStatus = (d: string) => { const n = Math.ceil((+new Date(d) - Date.now()) / 864e5); return n < 0 ? "Expired" : n <= 30 ? "Closing soon" : "Open"; };
export const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const L = (a: [string, string][]) => a.map(([label, href]) => ({ label, href }));
export const MENU = [
  { label: "About", href: "/about", blurb: "A network built to connect people, knowledge and opportunities.", items: L([["Our Story", "/about#story"], ["Mission & Vision", "/about#mission"], ["Leadership", "/about#leadership"], ["Our Team", "/about#team"]]) },
  { label: "Programmes", href: "/programmes", blurb: "Structured learning and expert conversations.", items: L([["Critical Thinking", "/programmes/critical-thinking"], ["Expert Talks", "/programmes/expert-talks"], ["Scholarship & PhD Mentorship", "/programmes/scholarship-phd-mentorship"]]) },
  { label: "Opportunities", href: "/opportunities", blurb: "Search papers, funding, fellowships and more.", items: L(["Calls for Papers", "Scholarships", "Conferences", "Fellowships", "Research Opportunities", "Internships", "Grants"].map((c) => [c, `/opportunities?cat=${encodeURIComponent(c)}`] as [string, string])) },
  { label: "Events", href: "/events", blurb: "Talks, workshops and community sessions.", items: L([["Upcoming Events", "/events"], ["Past Events", "/events#past"]]) },
  { label: "Fields", href: "/fields", blurb: "Nine interdisciplinary fields, one network.", items: L(FIELDS.map((f) => [f, `/fields/${slug(f)}`] as [string, string])) },
  { label: "Partner", href: "/partner", blurb: "Collaborate with AcademIQ as an institution.", items: L([["Institutional Partnerships", "/partner"], ["Collaboration Opportunities", "/partner#collaborate"], ["Become a Partner", "/partner#enquiry"]]) },
];
