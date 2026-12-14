import type { StaticImageData } from "next/image";

import portrait from "@/assets/images/omar-gamal.webp";

export type SectionId = "about" | "stack" | "work" | "resume" | "contact";
export type NavLink = { id: SectionId; label: string };
export type Social = { label: string; handle: string; href: string };
export type AboutRow = { title: string; text: string };

export type Profile = {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  location: string;
  availability: string;
  /** Hero line. Wrap one phrase in *asterisks* for the italic accent. */
  tagline: string;
  /** Meta description (≤ 160 characters). */
  description: string;
  /** The About paragraph, split into numbered cards. *Asterisks* = highlight. */
  about: readonly AboutRow[];
  email: string;
  cv: { href: `/${string}`; fileName: string; meta: string };
  photo: { src: StaticImageData; alt: string } | null;
  socials: { github: Social; linkedin: Social };
};

export const profile = {
  name: "Omar Gamal",
  firstName: "Omar",
  initials: "OG",
  role: "Full-Stack Developer",
  location: "Egypt",
  availability: "Open to work",
  tagline:
    "Full-stack developer building fast React interfaces and the *reliable* APIs behind them.",
  description:
    "Omar Gamal is a full-stack developer from Egypt building fast React and Next.js interfaces and reliable Node.js APIs. Ranked 1st in NTI's MEAN Stack track.",
  about: [
    {
      title: "Who I am",
      text: "I'm Omar, a Computer Science student at Kafr El-Sheikh University and a *full-stack developer* who works from the database schema to the last pixel.",
    },
    {
      title: "Back end first",
      text: "I started on the server: *REST APIs* in Express, MongoDB and PostgreSQL, JWT auth with refresh tokens, role-based access, and Stripe payments.",
    },
    {
      title: "Then the front end",
      text: "Then I moved up the stack. I build interfaces in *React and Next.js*, with TanStack Query for server state and React Hook Form with Zod for forms.",
    },
    {
      title: "How I think",
      text: "Competitive programming (ECPC, Alextreeme) taught me to think about *complexity early*. The same habit keeps my queries indexed and my bundles small.",
    },
    {
      title: "What's next",
      text: "I finished NTI's MEAN Stack track *ranked first* with 99.5%. Now I'm looking for a full-stack role, an internship, or a freelance project.",
    },
  ],
  email: "omar.gamal18200588@gmail.com",
  cv: {
    href: "/cv/Omar-Gamal-CV.pdf",
    fileName: "Omar-Gamal-CV.pdf",
    meta: "PDF · 1 page",
  },
  photo: {
    src: portrait,
    alt: "Omar Gamal at a tech conference, wearing an event badge",
  },
  socials: {
    github: {
      label: "GitHub",
      handle: "omar-gamal18",
      href: "https://github.com/omar-gamal18",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "omar-gamal",
      href: "https://www.linkedin.com/in/omar-gamal-8b1222354/",
    },
  },
} as const satisfies Profile;

/** Taken from the last About row: availability, not a second bio. */
export const contactIntent = "Open to full-stack roles, internships, and freelance projects.";

export const navLinks = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "resume", label: "Résumé" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly NavLink[];
