import { contactIntent, type SectionId } from "@/content/profile";

export type SectionCopy = {
  /** Order on the page, shown as "01". */
  index: number;
  /** Section labels read like API routes: "GET /work". */
  method: "GET" | "POST";
  path: `/${string}`;
  /** *Asterisks* mark the serif accent. */
  title: string;
  intro: string;
  /** A closing line, where the section has one. *Asterisks* = accent. */
  callout?: string;
};

export const sections = {
  about: {
    index: 2,
    method: "GET",
    path: "/about",
    title: "Back-end roots. Full-stack *reach*.",
    intro: "From competitive programming in Egypt to building full-stack applications.",
  },
  stack: {
    index: 3,
    method: "GET",
    path: "/stack",
    title: "The tools I *ship* with.",
    intro:
      "TypeScript end to end: React on the front, Node.js on the back, and the databases and tooling in between.",
  },
  work: {
    index: 1,
    method: "GET",
    path: "/work",
    title: "Selected *work*.",
    intro:
      "Team platforms and solo APIs: what each one does, what I built, and the code behind it.",
  },
  resume: {
    index: 4,
    method: "GET",
    path: "/resume",
    title: "The path *so far*.",
    intro: "Where I study, the track I finished first in, and where I taught.",
    callout: "The whole story, *on one page*.",
  },
  contact: {
    index: 5,
    method: "POST",
    path: "/contact",
    title: "Let's build *something*.",
    intro: contactIntent,
  },
} as const satisfies Record<SectionId, SectionCopy>;

/** The id of a section's heading, for aria-labelledby. */
export const sectionTitleId = (id: SectionId) => `${id}-title` as const;
