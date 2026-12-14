import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { StickyStack, StickyStackItem } from "@/components/motion/sticky-stack";
import { ExternalLink } from "@/components/shared/external-link";
import { ProjectStatus } from "@/components/shared/project-status";
import { ProjectVisual } from "@/components/shared/project-visual";
import { SectionHeader } from "@/components/shared/section-header";
import { TechList } from "@/components/shared/tech-list";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import {
  getFeaturedProjects,
  getMoreProjects,
  getRepoLink,
  type Project,
} from "@/content/projects";
import { sectionTitleId } from "@/content/sections";
import { pad2 } from "@/lib/utils";

export function Projects() {
  const featured = getFeaturedProjects();
  const more = getMoreProjects();

  return (
    <section
      id="work"
      aria-labelledby={sectionTitleId("work")}
      className="grain surface-ink section-y"
    >
      <div className="wrap">
        <SectionHeader section="work" />

        <StickyStack
          from="desktop"
          top="6rem"
          step="1rem"
          className="mt-9 md:mt-12"
          label="Featured projects"
        >
          {featured.map((project, index) => (
            <StickyStackItem
              key={project.slug}
              index={index}
              from="desktop"
              cardClassName="rounded-2xl"
            >
              <ProjectCard project={project} index={index} total={featured.length} />
            </StickyStackItem>
          ))}
        </StickyStack>

        {more.length > 0 ? <MoreProjects projects={more} /> : null}
      </div>
    </section>
  );
}

type ProjectCardProps = { project: Project; index: number; total: number };

function ProjectCard({ project, index, total }: ProjectCardProps) {
  const titleId = `project-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="grid gap-10 rounded-2xl border border-line bg-ink-2 p-6 sm:p-9 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-12 lg:p-10 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] stack-desktop:h-[36rem]"
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-xs text-subtle tabular-nums">
            {pad2(index + 1)} / {pad2(total)}
          </span>
          <ProjectStatus status={project.status} />
        </div>

        <h3
          id={titleId}
          className="mt-7 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.02] font-bold tracking-[-0.035em]"
        >
          {project.name}
        </h3>
        <p className="mt-3 eyebrow text-subtle">
          {project.kind} · {project.year}
        </p>
        <p className="mt-5 text-[1.0625rem] leading-relaxed text-paper/80">{project.tagline}</p>

        {project.highlights ? (
          <ul className="mt-5 space-y-2 text-[0.9375rem] leading-snug text-subtle">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.5625rem] size-1 shrink-0 rounded-full bg-signal"
                />
                {highlight}
              </li>
            ))}
          </ul>
        ) : null}

        <TechList
          tech={project.tech}
          limit={4}
          label={`${project.name} tech stack`}
          className="mt-6"
        />

        <ProjectActions project={project} />
      </div>

      {project.preview ? (
        <div className="relative min-w-0 rounded-xl bg-[radial-gradient(ellipse_at_65%_30%,#4b3a69,#262335_80%)] p-4 sm:p-7 lg:self-center">
          <ProjectVisual
            preview={project.preview}
            // Measured against the card grid: 7/12 column (xl), 5/11 (lg), full width below.
            sizes="(min-width: 1408px) 40rem, (min-width: 1280px) 45vw, (min-width: 1024px) 34vw, 76vw"
            phoneSizes="(min-width: 1408px) 10.5rem, (min-width: 1280px) 12vw, (min-width: 1024px) 9vw, 20vw"
          />
        </div>
      ) : null}
    </article>
  );
}

/** The case study (or the code, when there is none) first; other links stay quiet. */
function ProjectActions({ project }: { project: Project }) {
  const [firstLink, ...otherLinks] = project.links;
  const secondary = project.hasCaseStudy ? project.links : otherLinks;
  const name = <span className="sr-only">: {project.name}</span>;

  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8">
      {project.hasCaseStudy ? (
        <Button asChild>
          <Link href={`/projects/${project.slug}`}>
            Read the case study
            <ArrowRight aria-hidden="true" className="group-hover/button:translate-x-0.5" />
            {name}
          </Link>
        </Button>
      ) : firstLink ? (
        <Button asChild>
          <ExternalLink href={firstLink.href}>
            {firstLink.label}
            <ArrowUpRight
              aria-hidden="true"
              className="group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />
            {name}
          </ExternalLink>
        </Button>
      ) : null}

      {secondary.length > 0 ? (
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {secondary.map((link) => (
            <li key={link.href}>
              <ExternalLink
                href={link.href}
                className="inline-flex items-center gap-1 link-underline py-1 text-paper/80 transition-colors hover:text-paper"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
                {name}
              </ExternalLink>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function MoreProjects({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="mt-24 md:mt-32">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <h3 className="display-3">More on GitHub</h3>
        <ExternalLink
          href={profile.socials.github.href}
          className="inline-flex items-center gap-1.5 link-underline py-1 text-sm text-subtle transition-colors hover:text-paper"
        >
          All repositories
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </ExternalLink>
      </div>

      <ul>
        {projects.map((project) => {
          const repo = getRepoLink(project);
          if (!repo) return null;
          return (
            // The name is the link; its ::after stretches over the row, so the
            // whole row is clickable but the link's name stays short.
            <li
              key={project.slug}
              className="group relative grid gap-x-6 gap-y-2 border-b border-line py-6 sm:grid-cols-12 sm:items-center sm:py-7 sm:pr-12"
            >
              <ExternalLink
                href={repo.href}
                className="font-display text-xl font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-signal after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--focus-ring)] sm:col-span-4 sm:text-2xl"
              >
                {project.name}
              </ExternalLink>
              <p className="text-subtle sm:col-span-5">{project.tagline}</p>
              <p className="font-mono text-xs text-subtle sm:col-span-3">
                {project.tech.slice(0, 3).join(" · ")}
              </p>
              <ArrowUpRight
                aria-hidden="true"
                className="absolute top-1/2 right-0 hidden size-5 -translate-y-1/2 text-subtle transition-[color,translate] duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-[calc(50%+0.125rem)] group-hover:text-signal sm:block"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
