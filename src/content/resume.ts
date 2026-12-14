/** A date as shown ("Jul 2025") and as machine-readable for <time> ("2025-07"). */
export type TimelineDate = { label: string; dateTime: string };

export type TimelineEntry = {
  /** One date, or a start and an end. */
  dates: readonly [TimelineDate] | readonly [TimelineDate, TimelineDate];
  /** Read before the dates, e.g. "Expected". */
  datePrefix?: string;
  title: string;
  org: string;
  badge?: string;
  points: readonly string[];
  tags?: readonly string[];
};

export type Honor = { rank: string; title: string; detail: string };

export const timeline = [
  {
    datePrefix: "Expected",
    dates: [{ label: "May 2027", dateTime: "2027-05" }],
    title: "BSc in Computer Science",
    org: "Kafr El-Sheikh University · Kafr El-Sheikh, Egypt",
    points: [
      "Core coursework in algorithms, data structures, computer systems and software engineering.",
    ],
    tags: [
      "Algorithm Design & Analysis",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Computer Architecture",
      "Web Programming",
      "Software Engineering",
    ],
  },
  {
    dates: [
      { label: "Jul 2025", dateTime: "2025-07" },
      { label: "Aug 2025", dateTime: "2025-08" },
    ],
    title: "MEAN Stack Track",
    org: "NTI — National Telecommunication Institute",
    badge: "1st place · 99.5%",
    points: [
      "Intensive, government-sponsored scholarship covering MongoDB, Express.js, Angular and Node.js, focused on production-ready web applications.",
      "Finished first in the cohort with a final score of 99.5%.",
      "Hands-on with Angular component architecture, RxJS, REST API integration and full-stack deployment workflows.",
    ],
  },
  {
    dates: [
      { label: "Nov 2024", dateTime: "2024-11" },
      { label: "Apr 2025", dateTime: "2025-04" },
    ],
    title: "Backend Committee Member",
    org: "IEEE Kafr El-Sheikh Student Branch",
    points: [
      "Taught backend fundamentals (server-side development, REST API design, middleware and Express.js architecture) through hands-on sessions.",
      "Built committee projects with Node.js and JavaScript as part of a team.",
    ],
  },
] as const satisfies readonly TimelineEntry[];

export const honors = [
  { rank: "1st", title: "NTI MEAN Stack Track", detail: "Final score 99.5%" },
  { rank: "75th", title: "ECPC Qualifications", detail: "Egyptian Collegiate Programming Contest" },
  { rank: "18th", title: "Alextreeme ’24", detail: "Competitive programming" },
] as const satisfies readonly Honor[];
