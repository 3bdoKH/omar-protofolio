# Portfolio spec — Omar Gamal

The portfolio rebuild template, filled in for this site. It records what was decided and why. The code is the source of truth for details.

## Spec

**Owner:** Omar Gamal — Full-Stack Developer (React, Next.js, Node.js)
**Purpose:** A fast, credible portfolio for recruiters and freelance clients.
**Site language:** English. **Chat language:** Egyptian Arabic. Code, comments, commits and site copy stay English.
**Sources:** the CV (`public/cv/Omar-Gamal-CV.pdf`) and the public GitHub repositories of `omar-gamal18`. Every project claim was checked against its repository.

## Site structure

- `/` — Hero → About → Stack → Work → Résumé → Contact → Footer.
- `/projects/el3abha` and `/projects/grand-atlas` — the two case studies (`hasCaseStudy: true`). Any other slug is a 404 at build time.
- Hash targets: `/#about`, `/#stack`, `/#work`, `/#resume`, `/#contact`.

## Tech stack (as built)

| Area      | Choice                                                                             |
| --------- | ---------------------------------------------------------------------------------- |
| Framework | Next.js 16.5 (App Router, typed routes, React Compiler), React 19.3                |
| Language  | TypeScript 6.0 (strict). TS 7 is not yet supported by `typescript-eslint`          |
| Styling   | Tailwind CSS 4.3, shadcn/ui primitives: `button`, `card`, `badge`, `separator`     |
| Motion    | GSAP 3.15 + ScrollTrigger, Lenis 1.3. No other animation library                   |
| Content   | Typed files in `src/content/`. No CMS, database or auth                            |
| Contact   | `mailto:` and social links. No form backend                                        |
| Tooling   | ESLint 9 (flat config; the Next.js plugins do not support ESLint 10 yet), Prettier |
| Deploy    | Vercel, with `NEXT_PUBLIC_SITE_URL` set to the production origin                   |

Fonts (`next/font`): **Bricolage Grotesque** (display, optical sizes), **Geist** (body), **Geist Mono** (tags, eyebrows), **Instrument Serif** italic (accent words).

## Design direction

| Token                 | Value                                   |
| --------------------- | --------------------------------------- |
| Primary dark (ink)    | `#0e1013`, raised `#15181d` / `#1f232a` |
| Light surface (paper) | `#edeae2`, raised `#e3dfd4` / `#d7d2c4` |
| Accent (signal lime)  | `#ccf54a`, hover `#b5de2e`              |
| Muted                 | `#8b9099` on ink, `#5b6068` on paper    |

- Surfaces alternate, with no theme toggle: Hero ink → About paper → Stack paper → Work ink → Résumé paper → Contact ink → Footer ink.
- On paper, lime is only a fill behind ink text (highlighter marks, badges, buttons). Lime text on cream fails contrast.
- Concept: the developer as an API. Section labels read like routes (`GET /about`, `GET /work`, `POST /contact`), and project previews show real responses and real code.
- Grain texture, a blueprint grid, browser and phone frames for screenshots, and a duotone portrait (grayscale × lime).

## Motion (implemented)

1. **Lenis** on `html`, driven by `gsap.ticker` and synced to `ScrollTrigger.update`. Off under reduced motion.
2. **ScrollTrigger scrub** of `transform` and `opacity` only.
3. **Sticky stack + scale**: About (all screens) and Work (wide and tall windows only, ≥ 1024 × 760). Covered cards scale down and dim slightly.
4. **Hero parallax**: real code from El3abha and Grand Atlas plus the NTI honor card, desktop only, kept clear of the headline.
5. **Split headings**: words by default, letters on desktop for the hero, contact and case-study titles. Pure CSS, ≤ 800 ms.
6. **Scroll path**: the Résumé timeline spine draws itself as the section scrolls (desktop only).
7. **Hover and tap**: 150–300 ms, `transform` and `opacity`.

Banned and absent: 3D, Lottie, particles, cursor followers, autoplay video, infinite loops, horizontal scroll-jacking.

## Content

- **Tagline:** "Full-stack developer building fast React interfaces and the _reliable_ APIs behind them."
- **About:** five rows in `profile.ts` (Who I am, Back end first, Then the front end, How I think, What's next).
- **Contact intent:** "Open to full-stack roles, internships, and freelance projects."
- **Skills:** six groups in `skills.ts`, led by Frontend & React: React, Next.js, React Router, TanStack Query, Redux Toolkit, React Hook Form, Zod, Axios, Tailwind CSS, Vite, Angular, RxJS.
- **Projects** (`projects.ts`):
  - Case studies: **El3abha** (team project, backend lead, _in development_) and **Grand Atlas** (_live_).
  - Homepage cards: **Exam Platform API**, **E-commerce API** (code on GitHub).
  - "More on GitHub" rows: **Natours** (built while following a course, per its README) and **CPU Scheduling Simulator**.
- **Résumé:** BSc Computer Science (Kafr El-Sheikh University, expected May 2027), NTI MEAN Stack track (1st, 99.5%), IEEE backend committee. Honors: 1st NTI, 75th ECPC qualifications, 18th Alextreeme ’24.
- Phone number and GPA stay in the PDF only.

## Non-negotiables (status)

- [x] Lighthouse mobile ≥ 90: 100 in all categories on a local production build. Re-check on the production URL.
- [x] `next/image` everywhere, with `sizes` measured against the real layout widths.
- [x] `prefers-reduced-motion` respected everywhere.
- [x] Responsive from 360 px phones to 1920 px desktops, with no horizontal overflow.
- [x] Landmarks, skip link, alt text, visible focus, full keyboard access.
- [x] `sitemap.ts`, `robots.ts`, per-page metadata, Open Graph images, JSON-LD `Person`.

## Deviations from the template

- The résumé section id is `#resume` (not `#cv`), to match its `GET /resume` label.
- `@gsap/react` is not used. A small `useScrollMotion` hook lazy-loads GSAP and scopes everything to `gsap.matchMedia()`, which reverts on unmount. GSAP stays out of the initial bundle.
- The scroll path is the Résumé timeline spine (a `scaleY` fill), not a page-long lime SVG. On paper, lime fails contrast, and a transform is cheaper than `stroke-dashoffset`.
- Projects use `links` and `preview` (API response, code or screenshots) instead of `liveUrl` / `repoUrl` / `screenshots`. Only one project has a public live URL and screenshots.
- No `.cursor/rules/` files: the site was built without Cursor.

## Open items for the owner

- Confirm **Next.js** and **Redux Toolkit** in the skills list. They come from the request to list React libraries, not from a project repository.
- Replace the portrait with a higher-resolution photo. The current one is the GitHub avatar (320 px).
- Deploy El3abha (or link a demo video) to switch its status from "In development".
- Set `NEXT_PUBLIC_SITE_URL` on Vercel after choosing the domain.
