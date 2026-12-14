import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SplitHeadline } from "@/components/motion/split-headline";
import { AnchorLink } from "@/components/shared/anchor-link";
import { CodeWindow } from "@/components/shared/code-window";
import { ExternalLink } from "@/components/shared/external-link";
import { ProjectStatus } from "@/components/shared/project-status";
import { ProjectVisual } from "@/components/shared/project-visual";
import { TechList } from "@/components/shared/tech-list";
import { Button } from "@/components/ui/button";
import type { CaseStudyProject } from "@/content/projects";
import { pad2 } from "@/lib/utils";

type CaseStudyProps = { project: CaseStudyProject };

export function CaseStudy({ project }: CaseStudyProps) {
  return (
    <>
      <CaseStudyHero project={project} />
      <CaseStudyBody project={project} />
      <CaseStudyCode project={project} />
    </>
  );
}

function CaseStudyHero({ project }: CaseStudyProps) {
  const meta = [
    { label: "Role", value: project.role },
    { label: "Type", value: project.kind },
    { label: "Year", value: project.year },
    { label: "Built with", value: project.tech.slice(0, 3).join(" · ") },
  ];

  return (
    <header className="grain relative overflow-clip surface-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint" />

      <div className="relative wrap pt-32 pb-16 md:pt-40 md:pb-24">
        <AnchorLink
          href="/#work"
          className="group inline-flex items-center gap-2 py-1 text-sm text-subtle transition-colors hover:text-paper"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5"
          />
          All work
        </AnchorLink>

        <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3">
          <ProjectStatus status={project.status} />
          <p className="eyebrow text-subtle">Case study</p>
        </div>

        <SplitHeadline
          as="h1"
          text={project.name}
          by="chars"
          trigger="load"
          className="mt-7 -ml-[0.04em] font-display text-[clamp(3.75rem,13vw,11rem)] leading-[0.86] font-extrabold tracking-[-0.05em]"
        />
        <p className="mt-8 max-w-3xl lead text-paper/85">{project.tagline}</p>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="eyebrow text-subtle">{item.label}</dt>
              <dd className="mt-2.5 text-[0.9375rem] leading-snug">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.links.map((link, index) => (
            <Button key={link.href} asChild size="lg" variant={index === 0 ? "signal" : "outline"}>
              <ExternalLink href={link.href}>
                {link.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                />
              </ExternalLink>
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
}

/** The visual stays pinned on desktop while the story scrolls beside it. */
function CaseStudyBody({ project }: CaseStudyProps) {
  return (
    <div className="grain surface-paper section-y">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-x-12">
        {project.preview ? (
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <ProjectVisual
              preview={project.preview}
              sizes="(min-width: 1408px) 36.5rem, (min-width: 1024px) 41vw, 86vw"
              phoneSizes="(min-width: 1408px) 9.5rem, (min-width: 1024px) 11vw, 22vw"
            />
          </div>
        ) : null}

        <div className="min-w-0 space-y-16 md:space-y-20 lg:col-span-5 lg:col-start-8">
          <Chapter index={1} id="overview" title="Overview">
            <p className="lead">{project.summary}</p>
          </Chapter>

          <Chapter index={2} id="built" title="What I built">
            <ol className="border-t border-line">
              {project.bullets.map((bullet, index) => (
                <li
                  key={bullet}
                  className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-line py-5 leading-relaxed"
                >
                  <span aria-hidden="true" className="pt-[0.2rem] font-mono text-xs text-subtle">
                    {pad2(index + 1)}
                  </span>
                  {bullet}
                </li>
              ))}
            </ol>
          </Chapter>

          <Chapter index={3} id="tech" title="Stack">
            <TechList tech={project.tech} label={`${project.name} tech stack`} />
          </Chapter>
        </div>
      </div>
    </div>
  );
}

function CaseStudyCode({ project }: CaseStudyProps) {
  return (
    <section aria-labelledby="code-title" className="border-t border-line surface-paper section-y">
      <div className="wrap">
        <ChapterHeading index={4} id="code-title" title="Under the hood" />
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-subtle">
          Excerpts from the repository, each with the file it lives in.
        </p>

        <ol className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          {project.snippets.map((snippet, index) => (
            <Reveal
              as="li"
              key={snippet.caption}
              className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-12"
            >
              <div className="lg:col-span-4 lg:pt-2">
                <span className="font-mono text-xs text-subtle">{pad2(index + 1)}</span>
                <p className="mt-3 text-lg leading-relaxed">{snippet.caption}</p>
              </div>
              <CodeWindow
                file={snippet.file}
                code={snippet.code}
                className="min-w-0 lg:col-span-8"
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

type ChapterHeadingProps = { index: number; id: string; title: string };

function ChapterHeading({ index, id, title }: ChapterHeadingProps) {
  return (
    <h2 id={id} className="flex items-baseline gap-4">
      <span aria-hidden="true" className="font-mono text-xs text-subtle">
        {pad2(index)}
      </span>
      <span className="display-2">{title}</span>
    </h2>
  );
}

function Chapter({ children, ...heading }: ChapterHeadingProps & { children: ReactNode }) {
  return (
    <section aria-labelledby={heading.id}>
      <ChapterHeading {...heading} />
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** Closes a case study with a large link to the other one. */
export function NextCaseStudy({ project }: CaseStudyProps) {
  return (
    <nav aria-label="Next case study" className="border-t border-line surface-ink">
      <div className="wrap py-20 md:py-28">
        <Link href={`/projects/${project.slug}`} className="group block w-fit max-w-full">
          <span className="block eyebrow text-subtle">Next case study</span>
          <span className="mt-6 flex items-center gap-[0.25em] font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em] transition-colors duration-300 group-hover:text-signal">
            {project.name}
            <ArrowRight
              aria-hidden="true"
              className="size-[0.55em] shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-[0.12em]"
            />
          </span>
        </Link>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-subtle">{project.tagline}</p>
      </div>
    </nav>
  );
}
