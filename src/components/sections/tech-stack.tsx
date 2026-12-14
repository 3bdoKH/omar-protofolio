import { IconStrip } from "@/components/motion/icon-strip";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { TechList } from "@/components/shared/tech-list";
import { sectionTitleId } from "@/content/sections";
import { skillIcons } from "@/content/skill-icons";
import { skillGroups, type SkillGroup } from "@/content/skills";
import { cn, pad2 } from "@/lib/utils";

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby={sectionTitleId("stack")}
      className="relative overflow-clip border-t border-line surface-paper section-y"
    >
      <div className="wrap">
        <SectionHeader section="stack" />
      </div>

      <IconStrip className="mt-14 md:mt-20">
        {skillIcons.map((icon) => (
          <li
            key={icon.title}
            className="flex shrink-0 items-center gap-3 rounded-full border border-line bg-raised py-2.5 pr-5 pl-3"
          >
            <svg viewBox="0 0 24 24" className="size-6 fill-current" focusable="false">
              <path d={icon.path} />
            </svg>
            <span className="text-sm font-medium whitespace-nowrap">{icon.title}</span>
          </li>
        ))}
      </IconStrip>

      <div className="wrap mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={(index % 3) * 80} className="h-full">
            <SkillCard group={group} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-3xl border p-6 sm:p-7",
        group.featured ? "border-transparent surface-ink" : "border-line bg-raised",
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[1.375rem] font-semibold tracking-[-0.02em]">
          {group.title}
        </h3>
        <span aria-hidden="true" className="font-mono text-xs text-subtle">
          {pad2(index + 1)}
        </span>
      </div>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-subtle">{group.summary}</p>
      <TechList
        tech={group.skills}
        variant={group.featured ? "solid" : "outline"}
        label={`${group.title} skills`}
        className="mt-6 pt-1"
      />
    </article>
  );
}
