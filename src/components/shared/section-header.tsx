import { SplitHeadline } from "@/components/motion/split-headline";
import { RouteTag } from "@/components/shared/route-tag";
import type { SectionId } from "@/content/profile";
import { sections, sectionTitleId } from "@/content/sections";
import { cn, pad2 } from "@/lib/utils";

type SectionHeaderProps = {
  section: SectionId;
  className?: string;
};

/** "01 — GET /about": the section's number and its route-style label. */
export function SectionLabel({ section, className }: SectionHeaderProps) {
  const { index, method, path } = sections[section];

  return (
    <p className={cn("flex items-center gap-3 eyebrow text-subtle", className)}>
      <span>{pad2(index)}</span>
      <span aria-hidden="true" className="h-px w-10 bg-line" />
      <RouteTag method={method} path={path} />
    </p>
  );
}

/** Label, split title and intro, all from content/sections.ts. */
export function SectionHeader({ section, className }: SectionHeaderProps) {
  const { title, intro } = sections[section];

  return (
    <header className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-8">
        <SectionLabel section={section} />
        <SplitHeadline
          as="h2"
          id={sectionTitleId(section)}
          text={title}
          className="mt-6 display-1"
        />
      </div>
      <p className="max-w-md text-lg leading-relaxed text-subtle lg:col-span-4 lg:justify-self-end">
        {intro}
      </p>
    </header>
  );
}
