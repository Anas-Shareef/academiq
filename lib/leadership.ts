// Central source of truth for AcademIQ people.
// Names, positions and areas of responsibility are confirmed from the brief.
// Portraits and biographies are placeholders until approved content is supplied.
// To use a real portrait: add the file to /public/team/ and set `photo` to "/team/filename.jpg".

export type TeamProfile = {
  id: string;
  name: string;
  role: string;
  area?: string;
  bio?: string;
  variant: number;
  photo?: string;
};

export const LEADERSHIP: TeamProfile[] = [
  {
    id: "hisham-abdulla",
    name: "Hisham Abdulla",
    role: "Founder",
    variant: 0,
    bio: "Sets AcademIQ's vision and overall direction.",
  },
  {
    id: "luqman",
    name: "Luqman",
    role: "Co-founder",
    area: "Strategy & Development",
    variant: 1,
    bio: "Leads strategy and programme development across AcademIQ.",
  },
  {
    id: "diyana",
    name: "Diyana",
    role: "Co-founder",
    area: "Operations & Management",
    variant: 2,
    bio: "Oversees operations and organisational management across AcademIQ.",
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
