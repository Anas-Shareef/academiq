// Central source of truth for AcademIQ people.
// Names, positions and areas of responsibility are confirmed from the brief.
// Leadership portraits are real, background-removed assets in /public/team/.
// Core Team portraits remain neutral placeholders until approved photos are supplied.

/** Visual theme applied behind each leadership cut-out. */
export type PortraitTheme = "founder" | "cyan" | "violet";

export type TeamProfile = {
  id: string;
  name: string;
  role: string;
  area?: string;
  bio?: string;
  variant: number;
  photo?: string;
  theme?: PortraitTheme;
};

export const LEADERSHIP: TeamProfile[] = [
  {
    id: "hisham-abdulla",
    name: "Hisham Abdulla",
    role: "Founder",
    variant: 0,
    bio: "Sets AcademIQ's vision and overall direction.",
    theme: "founder",
    photo: "/team/hisham-abdulla.webp",
  },
  {
    id: "luqman",
    name: "Luqman",
    role: "Co-founder",
    area: "Strategy & Development",
    variant: 1,
    bio: "Leads strategy and programme development across AcademIQ.",
    theme: "cyan",
    photo: "/team/luqman.webp",
  },
  {
    id: "diyana",
    name: "Diyana",
    role: "Co-founder",
    area: "Operations & Management",
    variant: 2,
    bio: "Oversees operations and organisational management across AcademIQ.",
    theme: "violet",
    photo: "/team/diyana.webp",
  },
];

export const CORE_TEAM: TeamProfile[] = [
  { id: "naja", name: "Naja", role: "Programme Coordinator", variant: 3 },
  { id: "amna", name: "Amna", role: "Assistant Programme Coordinator", variant: 4 },
  { id: "shaana", name: "Shaana", role: "Graphic Designer", variant: 0 },
  { id: "razi-rahman", name: "Razi Rahman", role: "Graphic Designer", variant: 1 },
  { id: "anas", name: "Anas", role: "Web Developer", variant: 2 },
];

export const FOUNDER = LEADERSHIP[0];
export const COFOUNDERS = LEADERSHIP.slice(1);
