export type SkillGroup = {
  title: string;
  summary: string;
  skills: readonly string[];
  /** Rendered inverted (ink card) to lead the grid. */
  featured?: boolean;
};

export const skillGroups = [
  {
    title: "Frontend & React",
    summary: "Component-driven interfaces with typed data fetching and validated forms.",
    featured: true,
    skills: [
      "React",
      "Next.js",
      "React Router",
      "TanStack Query",
      "Redux Toolkit",
      "React Hook Form",
      "Zod",
      "Axios",
      "Tailwind CSS",
      "Vite",
      "Angular",
      "RxJS",
    ],
  },
  {
    title: "Backend",
    summary:
      "Layered Node.js services: routes, controllers, validators and central error handling.",
    skills: [
      "Node.js",
      "Express.js",
      "Prisma",
      "Mongoose",
      "Stripe",
      "Cloudinary",
      "Multer",
      "Sharp",
    ],
  },
  {
    title: "APIs & Auth",
    summary: "Documented REST APIs with token auth and role-based access.",
    skills: [
      "REST APIs",
      "Swagger / OpenAPI",
      "JWT",
      "Refresh tokens",
      "OAuth 2.0",
      "Role-based access",
      "Rate limiting",
    ],
  },
  {
    title: "Databases",
    summary: "Relational and document data, modeled around the queries it serves.",
    skills: ["PostgreSQL", "MongoDB", "MS SQL Server"],
  },
  {
    title: "Languages",
    summary: "TypeScript and JavaScript for the web, plus the CS fundamentals.",
    skills: ["TypeScript", "JavaScript", "C#", "C++", "SQL"],
  },
  {
    title: "Testing & Tooling",
    summary: "Tests, version control and API tooling that keep releases boring.",
    skills: [
      "Jest",
      "React Testing Library",
      "Node test runner",
      "Git",
      "GitHub Actions",
      "Postman",
      "Apidog",
      "Vercel",
    ],
  },
] as const satisfies readonly SkillGroup[];
