# Omar Gamal — Portfolio

Personal site of **Omar Gamal**, full-stack developer (React, Next.js, Node.js). A single scrolling page (About, Stack, Work, Résumé, Contact) plus one case-study page for each of the two flagship projects.

## Stack

- **Next.js 16** (App Router, Turbopack, typed routes, React Compiler) and **React 19**
- **TypeScript** (strict), **Tailwind CSS v4** (CSS-first tokens in `globals.css`), **shadcn/ui** primitives
- **GSAP + ScrollTrigger** and **Lenis**, loaded lazily after the page is interactive
- **sugar-high** for code highlighting on the server, **simple-icons** for brand marks
- **next/og** for the Open Graph images and icons, **next/font** for self-hosted fonts

## Getting started

Requires Node.js 20.9 or newer (`.nvmrc` pins 24).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | What it does                                            |
| ------------------- | ------------------------------------------------------- |
| `npm run dev`       | Development server                                      |
| `npm run build`     | Production build (every route is prerendered as static) |
| `npm start`         | Serve the production build                              |
| `npm run lint`      | ESLint (Next.js Core Web Vitals + TypeScript rules)     |
| `npm run typecheck` | Generate route types, then `tsc --noEmit`               |
| `npm run format`    | Prettier, including Tailwind class sorting              |
| `npm run check`     | Lint, type check and format check together              |

## Project structure

```
src/
  app/            Routes: home, /projects/[slug], 404, sitemap, robots, manifest, OG images, icons
  components/
    sections/     Hero, About, TechStack, Projects, Resume, Contact, CaseStudy
    shared/       Navbar, Footer, code / API / browser frames, links, labels
    motion/       SmoothScroll, SplitHeadline, StickyStack, ParallaxLayer, Reveal,
                  IconStrip, ScrollPath, ScrollProgress
    ui/           shadcn/ui primitives (button, card, badge, separator)
  content/        All copy and data: profile, sections, skills, skill-icons, projects, resume
  hooks/          useScrollMotion (lazy GSAP + matchMedia), useActiveSection (scroll spy)
  lib/            GSAP loader, Lenis helper, in-view reveals, split text, site URL, OG card
  assets/         Portrait, project screenshots, fonts for the OG images
public/cv/        Omar-Gamal-CV.pdf
```

Route files stay thin and compose section components. Components hold no copy beyond UI labels; the text lives in `src/content/`.

## Editing content

- **Text:** edit the typed files in `src/content/`. Wrap a phrase in `*asterisks*` for the accent style.
- **Projects:** add an entry to `src/content/projects.ts`.
  - `featured: true` makes it a large card on the homepage; otherwise it is a row under "More on GitHub".
  - `hasCaseStudy: true` creates `/projects/<slug>` with its OG image and sitemap entry. TypeScript then requires `summary`, `bullets` and `snippets`. Keep case studies to two.
  - `status` is `live`, `in-development` or `source` ("Code on GitHub"). Never mark unfinished work as live.
- **Screenshots:** add WebP files under `src/assets/images/projects/` and import them in `projects.ts`. Static imports give `next/image` the dimensions and a blur placeholder.
- **Portrait:** replace `src/assets/images/omar-gamal.webp` and keep the file name. A 4:5 photo of about 800×1000 px is ideal.
- **CV:** replace `public/cv/Omar-Gamal-CV.pdf`.

## Performance and accessibility

- Every route is static HTML. GSAP and Lenis download after hydration and never block the first paint.
- Headline reveals and the reading-progress bar are pure CSS; code is highlighted at build time.
- Only `transform` and `opacity` are animated. Sticky cards stack only where the window is tall enough to show a whole card.
- `prefers-reduced-motion: reduce` turns off Lenis, sticky stacking, parallax and scrubbed motion, and shows content immediately.
- Skip link, landmarks, visible focus rings, keyboard-reachable code blocks, screen-reader labels on every external link.
- Lighthouse (mobile, local production build): 100 in all four categories on `/`, `/projects/el3abha` and `/projects/grand-atlas`. Re-measure on the production URL after each deploy.

## Deploying to Vercel

1. Push the repository to GitHub and import it in Vercel. The framework is detected automatically.
2. In **Project Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the production origin, without a trailing slash (for example `https://omar-gamal.vercel.app`). Metadata, the sitemap, robots and OG URLs use it. If it is missing, Vercel's production URL is used.
3. Deploy, then open `/`, `/projects/el3abha`, `/projects/grand-atlas`, `/sitemap.xml` and `/robots.txt`, and check a link preview of the homepage.
4. Run Lighthouse (mobile) against the production URL.
