import { ArrowUpRight, Download } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollPath } from "@/components/motion/scroll-path";
import { AccentedText } from "@/components/shared/accented-text";
import { ExternalLink } from "@/components/shared/external-link";
import { SectionHeader } from "@/components/shared/section-header";
import { TechList } from "@/components/shared/tech-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { honors, timeline, type TimelineEntry } from "@/content/resume";
import { sections, sectionTitleId } from "@/content/sections";
import { cn } from "@/lib/utils";

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby={sectionTitleId("resume")}
      className="grain surface-paper section-y"
    >
      <div className="wrap">
        <SectionHeader section="resume" />

        <div className="mt-14 grid gap-x-8 gap-y-20 md:mt-20 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <ScrollPath className="top-3 bottom-3 left-[0.6875rem]" />
            <ol aria-label="Education and experience" className="space-y-14 md:space-y-16">
              {timeline.map((entry) => (
                <TimelineItem key={entry.title} entry={entry} />
              ))}
            </ol>
          </div>

          <Honors className="lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:self-start" />
        </div>

        <CvCallout />
      </div>
    </section>
  );
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const [start, end] = entry.dates;

  return (
    <Reveal as="li" className="relative pl-12 sm:pl-16">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 grid size-6 place-items-center rounded-full border border-ink/70 bg-paper"
      >
        <span className="size-2 rounded-full bg-ink" />
      </span>

      <p className="pt-1 eyebrow text-subtle">
        {entry.datePrefix ? `${entry.datePrefix} ` : null}
        <time dateTime={start.dateTime}>{start.label}</time>
        {end ? (
          <>
            {" – "}
            <time dateTime={end.dateTime}>{end.label}</time>
          </>
        ) : null}
      </p>
      <h3 className="mt-3 display-3">{entry.title}</h3>
      <p className="mt-1.5 text-subtle">{entry.org}</p>
      {entry.badge ? (
        <Badge variant="signal" className="mt-4 font-semibold">
          {entry.badge}
        </Badge>
      ) : null}

      <ul className="mt-5 max-w-2xl space-y-2.5 leading-relaxed">
        {entry.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-[0.6875rem] size-1 shrink-0 rounded-full bg-current opacity-50"
            />
            {point}
          </li>
        ))}
      </ul>

      {entry.tags ? (
        <TechList tech={entry.tags} label={`${entry.title} coursework`} className="mt-5" />
      ) : null}
    </Reveal>
  );
}

function Honors({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h3 className="eyebrow text-subtle">Honors &amp; contests</h3>
      {/* Subgrid keeps the rank column aligned across rows. */}
      <ul className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 border-t border-line">
        {honors.map((honor, index) => (
          <li
            key={honor.title}
            className="col-span-2 grid grid-cols-subgrid items-baseline border-b border-line py-6"
          >
            <span className="font-display text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-extrabold tracking-[-0.05em]">
              <span className={cn(index === 0 && "marker")}>{honor.rank}</span>
            </span>
            <span>
              <span className="block text-lg leading-snug font-medium">{honor.title}</span>
              <span className="mt-1 block text-sm text-subtle">{honor.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The large CV line and the lime button to the PDF. */
function CvCallout() {
  const { cv } = profile;

  return (
    <Reveal className="relative mt-20 overflow-clip rounded-[2rem] surface-ink md:mt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint" />
      <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
        <div className="lg:col-span-8">
          <p className="eyebrow text-subtle">Résumé · {cv.meta}</p>
          <p className="mt-5 display-1">
            <AccentedText text={sections.resume.callout} />
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:flex-col lg:justify-self-end">
          <Button asChild size="lg">
            <a href={cv.href} download={cv.fileName}>
              Download CV
              <Download aria-hidden="true" className="group-hover/button:translate-y-0.5" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <ExternalLink href={cv.href}>
              Open in browser
              <ArrowUpRight
                aria-hidden="true"
                className="group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              />
            </ExternalLink>
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
