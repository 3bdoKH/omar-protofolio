import type { StaticImageData } from "next/image";

import grandAtlasDesktop from "@/assets/images/projects/grand-atlas-desktop.webp";
import grandAtlasMobile from "@/assets/images/projects/grand-atlas-mobile.webp";

/* ---------------------------------------------------------------------
   Types
   --------------------------------------------------------------------- */
export type ProjectStatus = "live" | "in-development" | "source";

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-development": "In development",
  source: "Code on GitHub",
};

export type CodeSnippet = {
  /** Path inside the project's repository. */
  file: string;
  code: string;
  caption: string;
};

export type SlotPreview = { time: string; state: "free" | "booked" | "blocked" };

export type ProjectPreview =
  | {
      kind: "api";
      method: "GET" | "POST";
      path: string;
      status: string;
      /** Response body (JSON), shown as an example. */
      body: string;
      slots?: readonly SlotPreview[];
    }
  | { kind: "code"; file: string; code: string }
  | {
      kind: "screenshots";
      desktop: StaticImageData;
      mobile?: StaticImageData;
      /** Host shown in the browser frame's address bar. */
      host: string;
      alt: string;
      mobileAlt?: string;
    };

export type ProjectLink = { kind: "live" | "repo" | "docs"; label: string; href: string };

type ProjectBase = {
  slug: string;
  name: string;
  tagline: string;
  /** e.g. "Full-stack · Team project" */
  kind: string;
  role: string;
  year: string;
  status: ProjectStatus;
  /** Big sticky card on the homepage; otherwise a row under "More on GitHub". */
  featured: boolean;
  /** Two or three short lines (≤ 60 characters) for the homepage card. */
  highlights?: readonly string[];
  tech: readonly string[];
  links: readonly ProjectLink[];
  preview?: ProjectPreview;
};

/** A /projects/[slug] page. Capped at two (see portfolio-spec.md). */
type CaseStudy = {
  hasCaseStudy: true;
  /** Overview paragraph. */
  summary: string;
  /** "What I built". */
  bullets: readonly string[];
  /** Real code from the repository. */
  snippets: readonly CodeSnippet[];
};

export type Project = ProjectBase & (CaseStudy | { hasCaseStudy: false });
export type CaseStudyProject = ProjectBase & CaseStudy;

/* ---------------------------------------------------------------------
   Data — every claim below is backed by the project's repository.
   --------------------------------------------------------------------- */
export const projects = [
  {
    slug: "el3abha",
    name: "El3abha",
    tagline:
      "A sports-venue booking platform: find a pitch, grab a free slot, and pay the deposit, all in a few taps.",
    kind: "Full-stack · Team project",
    role: "Backend lead",
    year: "2026",
    status: "in-development",
    hasCaseStudy: true,
    featured: true,
    highlights: [
      "Led the backend: structure, auth, venues, bookings and users",
      "Live slot availability; double-booking races end in a 409",
      "Refresh tokens in HTTP-only, SameSite=strict cookies",
    ],
    summary:
      "El3abha is a sports-venue booking platform built by a team in the Digital Egypt Pioneers Initiative (DEPI). Players find a venue, pick a free slot and upload an InstaPay deposit receipt; owners review bookings and manage their schedules; admins moderate the platform. I led the backend: its structure and setup, authentication, and the venue, booking and user controllers.",
    bullets: [
      "Structured the Express 5 API (routes, controllers, validators and centralized error handling) under /api/v1, documented with Swagger and published on Apidog.",
      "Built authentication with short-lived access tokens and refresh tokens in HTTP-only, SameSite=strict cookies scoped to the auth path, plus a hashed, expiring password-reset code.",
      "Computed live slot availability from opening hours, active bookings, owner-blocked times and the clock. A unique constraint turns a double-booking race into a clean 409.",
      "Stored payment receipts on Cloudinary and deleted them automatically when a booking fails to save.",
      "Modeled players, owners and admins on PostgreSQL with Prisma and versioned migrations, with role checks in middleware.",
    ],
    tech: [
      "Node.js",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Cloudinary",
      "Swagger",
      "React 19",
      "Vite",
      "Tailwind CSS",
    ],
    links: [
      { kind: "repo", label: "Source code", href: "https://github.com/omar-gamal18/El3abha" },
      { kind: "docs", label: "API docs", href: "https://el3abha.apidog.io" },
    ],
    preview: {
      kind: "api",
      method: "GET",
      path: "/api/v1/bookings/venues/12/slots?date=2026-12-12",
      status: "200 OK",
      body: `{
  "success": true,
  "message": "slots fetched",
  "data": {
    "price": 450,
    "slots": [
      { "startTime": "17:00", "endTime": "18:00", "available": true },
      { "startTime": "18:00", "endTime": "19:00", "available": false },
      { "startTime": "19:00", "endTime": "20:00", "available": true }
    ]
  }
}`,
      slots: [
        { time: "17:00", state: "free" },
        { time: "18:00", state: "booked" },
        { time: "19:00", state: "free" },
        { time: "20:00", state: "blocked" },
        { time: "21:00", state: "free" },
      ],
    },
    snippets: [
      {
        file: "Backend/src/controllers/booking.controller.js",
        caption:
          "Availability is derived, never stored: every slot is checked against active bookings, owner blocks and the current time.",
        code: `exports.getVenueSlots = async (req, res) => {
  const { date } = req.query;

  const venue = await Venue.whereUnique({ id: Number(req.params.id) }).first();
  if (!venue || venue.status !== "approved" || !venue.isActive) {
    throw new AppError("Venue not found", 404);
  }

  const bookings = await Booking.where({ venueId: venue.id, date: new Date(date) })
    .where((b) => b.status.in(ACTIVE_STATUSES))
    .all();
  const takenTimes = bookings.map((b) => b.startTime);
  const blocks = await BlockedSlot.where({ venueId: venue.id, date }).all();

  const slots = getSlots(venue).map((slot) => ({
    startTime: slot.startTime,
    endTime: slot.endTime,
    available:
      !takenTimes.includes(slot.startTime) &&
      !isPastSlot(date, slot) &&
      !isSlotBlocked(slot, blocks, venue),
  }));

  return sendSuccess(res, { price: venue.hourlyPrice, slots }, "slots fetched");
};`,
      },
      {
        file: "Backend/src/controllers/booking.controller.js",
        caption:
          "Two players can hit the same slot at the same moment. The database decides, the API answers 409, and the orphaned receipt is cleaned up.",
        code: `  } catch (error) {
    // the booking was not saved, so delete the uploaded receipt
    deleteFromCloudinary(receipt.public_id).catch(console.error);

    // two players booked the same slot at the same moment
    if (isUniqueViolation(error)) {
      throw new AppError("This slot was just booked, please pick another", 409);
    }
    throw error;
  }`,
      },
      {
        file: "Backend/src/controllers/auth.controller.js",
        caption:
          "The refresh token never touches JavaScript: HTTP-only, SameSite=strict, and only sent to the auth routes.",
        code: `const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/api/v1/auth",
  maxAge: REFRESH_DAYS * 24 * 60 * 60 * 1000,
};`,
      },
    ],
  },
  {
    slug: "grand-atlas",
    name: "Grand Atlas",
    tagline:
      "A responsive real-estate platform for browsing units, projects, developers and zones, with an admin area to run it.",
    kind: "Front-end · React",
    role: "Front-end developer",
    year: "2026",
    status: "live",
    hasCaseStudy: true,
    featured: true,
    highlights: [
      "Ten feature modules, with every route lazy-loaded",
      "TanStack Query caching with targeted invalidation",
      "React Hook Form + Zod, tested with Jest and Testing Library",
    ],
    summary:
      "Grand Atlas is a luxury real-estate website built with React 19 on top of a production REST API. Visitors browse units, projects, developers and zones, explore them on an interactive Leaflet map and get in touch; admins manage listings, images and users. I built the front end: architecture, data layer, forms, SEO, tests and deployment.",
    bullets: [
      "Organized the app by feature: ten modules (units, projects, developers, zones, map, auth, admin and more), each owning its API calls, hooks and pages.",
      "Managed server state with TanStack Query: cached queries, mutations that invalidate related caches, and a retry policy that only retries network and 5xx failures.",
      "Lazy-loaded every route through React Router 7, so a first visit only downloads the page it renders.",
      "Validated forms with React Hook Form and Zod; handled SEO with React Helmet Async and a build step that writes sitemap.xml and robots.txt.",
      "Tested the API client, providers, hooks, pages and forms with Jest and React Testing Library, and deployed on Vercel with a rewrite that proxies the API to avoid CORS.",
    ],
    tech: [
      "React 19",
      "Vite",
      "React Router 7",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Axios",
      "Tailwind CSS v4",
      "Leaflet",
      "Jest",
      "Testing Library",
      "Vercel",
    ],
    links: [
      { kind: "live", label: "Live site", href: "https://grand-atlas-liard.vercel.app" },
      { kind: "repo", label: "Source code", href: "https://github.com/omar-gamal18/Grand-Atlas" },
    ],
    preview: {
      kind: "screenshots",
      desktop: grandAtlasDesktop,
      mobile: grandAtlasMobile,
      host: "grand-atlas-liard.vercel.app",
      alt: "Grand Atlas home page on desktop: a full-width photo of a modern villa under the headline “Redefining the Horizon of Modern Luxury Living”.",
      mobileAlt:
        "Grand Atlas home page on a phone, with the same headline stacked over the villa photo.",
    },
    snippets: [
      {
        file: "src/features/projects/hooks/useProjects.js",
        caption:
          "Each feature exposes small TanStack Query hooks. Pages never call the API directly, and a mutation refreshes every cache it affects.",
        code: `export function useProject(id) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: () => fetchProject(id),
    enabled: Boolean(id),
  });
}

export function useProjectMutations() {
  const queryClient = useQueryClient();
  const invalidate = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["projects"] }),
      queryClient.invalidateQueries({ queryKey: ["units"] }),
    ]);

  return {
    create: useMutation({ mutationFn: createProject, onSuccess: invalidate }),
    update: useMutation({ mutationFn: updateProject, onSuccess: invalidate }),
    remove: useMutation({ mutationFn: deleteProject, onSuccess: invalidate }),
  };
}`,
      },
      {
        file: "src/app/providers.jsx",
        caption:
          "Client errors (4xx) are final; only network failures and 5xx responses get one retry.",
        code: `function shouldRetryQuery(failureCount, error) {
  const status = error?.response?.status;
  return failureCount < 1 && (status === undefined || status >= 500);
}`,
      },
      {
        file: "src/features/contact/components/ContactForm.jsx",
        caption: "One Zod schema drives validation and the error messages the user sees.",
        code: `const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().optional(),
  message: z.string().trim().min(1, "Enter a message."),
});`,
      },
    ],
  },
  {
    slug: "exam-platform-api",
    name: "Exam Platform API",
    tagline:
      "A secure REST API for creating, delivering, submitting and auto-grading college exams.",
    kind: "Backend · REST API",
    role: "Backend developer",
    year: "2026",
    status: "source",
    hasCaseStudy: false,
    featured: true,
    highlights: [
      "Four roles enforced with JWT and route-level guards",
      "One-time exam attempts, graded automatically",
      "25 unit tests on Node's built-in test runner",
    ],
    tech: [
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "JWT",
      "express-validator",
      "node:test",
      "Sinon",
    ],
    links: [
      {
        kind: "repo",
        label: "Source code",
        href: "https://github.com/omar-gamal18/exam-platform-api",
      },
    ],
    preview: {
      kind: "code",
      file: "routers/exam.router.js",
      code: `router.use(protect);

router.post(
  "/:examId/start",
  allowedTo("student"),
  validate(examIdParamValidator),
  startExam,
);
router.get(
  "/:examId/submissions",
  allowedTo("instructor", "admin"),
  validate(examIdParamValidator),
  getExamSubmissions,
);`,
    },
  },
  {
    slug: "e-commerce-api",
    name: "E-commerce API",
    tagline: "The backend of an online store: catalog, cart, coupons, orders and Stripe checkout.",
    kind: "Backend · REST API",
    role: "Backend developer",
    year: "2026",
    status: "source",
    hasCaseStudy: false,
    featured: true,
    highlights: [
      "Stripe Checkout, confirmed by a signed webhook",
      "Cart, coupons and cash-on-delivery orders",
      "Sharp image uploads, rate limiting and input sanitizing",
    ],
    tech: ["Node.js", "Express 5", "MongoDB", "Mongoose", "Stripe", "Sharp", "JWT"],
    links: [
      { kind: "repo", label: "Source code", href: "https://github.com/omar-gamal18/e-commerce-" },
    ],
    preview: {
      kind: "code",
      file: "controllers/orderController.js",
      code: `let event;

try {
  event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
} catch (err) {
  return res.status(400).send(\`Webhook Error: \${err.message}\`);
}

if (event.type === "checkout.session.completed") {
  await createCardOrder(event.data.object);
}

res.status(200).json({ received: true });`,
    },
  },
  {
    slug: "natours",
    name: "Natours",
    tagline: "Tour-booking API with Stripe payments, geospatial search and reviews.",
    kind: "Backend · REST API",
    role: "Backend developer",
    year: "2026",
    status: "source",
    hasCaseStudy: false,
    featured: false,
    tech: ["Node.js", "Express 5", "MongoDB", "Stripe", "JWT"],
    links: [
      { kind: "repo", label: "Source code", href: "https://github.com/omar-gamal18/natours" },
    ],
  },
  {
    slug: "cpu-scheduler",
    name: "CPU Scheduling Simulator",
    tagline: "Interactive FCFS and SJF scheduler with Gantt charts and performance metrics.",
    kind: "Front-end · Vanilla JS",
    role: "Developer",
    year: "2026",
    status: "source",
    hasCaseStudy: false,
    featured: false,
    tech: ["JavaScript", "MVC", "HTML", "CSS"],
    links: [
      {
        kind: "repo",
        label: "Source code",
        href: "https://github.com/omar-gamal18/CpuScheduler-main",
      },
    ],
  },
] as const satisfies readonly Project[];

/** Two real excerpts for the hero collage: one backend, one React. */
export const heroCode = [
  {
    project: "El3abha",
    file: "auth.controller.js",
    code: `const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/api/v1/auth",
  maxAge: REFRESH_DAYS * 24 * 60 * 60 * 1000,
};`,
  },
  {
    project: "Grand Atlas",
    file: "useProjects.js",
    code: `export function useProject(id) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: () => fetchProject(id),
    enabled: Boolean(id),
  });
}`,
  },
] as const;

/* ---------------------------------------------------------------------
   Queries
   --------------------------------------------------------------------- */
const all: readonly Project[] = projects;

const isCaseStudy = (project: Project): project is CaseStudyProject => project.hasCaseStudy;

export const getFeaturedProjects = () => all.filter((project) => project.featured);
export const getMoreProjects = () => all.filter((project) => !project.featured);
export const getCaseStudyProjects = () => all.filter(isCaseStudy);

export function getCaseStudy(slug: string): CaseStudyProject | undefined {
  return getCaseStudyProjects().find((project) => project.slug === slug);
}

/** The case study after `slug`, wrapping around. */
export function getNextCaseStudy(slug: string): CaseStudyProject | undefined {
  const studies = getCaseStudyProjects();
  const index = studies.findIndex((project) => project.slug === slug);
  return studies.length > 1 ? studies[(index + 1) % studies.length] : undefined;
}

export const getRepoLink = (project: Project) => project.links.find((link) => link.kind === "repo");
