import { StickyStack, StickyStackItem } from "@/components/motion/sticky-stack";
import { AccentedText } from "@/components/shared/accented-text";
import { Portrait } from "@/components/shared/portrait";
import { SectionHeader } from "@/components/shared/section-header";
import { profile } from "@/content/profile";
import { sectionTitleId } from "@/content/sections";
import { cn, pad2 } from "@/lib/utils";

export function About() {
  const rows = profile.about;

  return (
    <section
      id="about"
      aria-labelledby={sectionTitleId("about")}
      className="grain surface-paper section-y"
    >
      <div className="wrap">
        <SectionHeader section="about" />

        <StickyStack className="mt-14 md:mt-20" top="6.5rem" step="1.25rem" label="About me">
          {rows.map((row, index) => {
            const isLast = index === rows.length - 1;
            return (
              <StickyStackItem key={row.title} index={index} cardClassName="rounded-[2rem]">
                <article
                  className={cn(
                    // Equal heights, so each covered card hides fully behind the next.
                    "grid min-h-[min(30rem,calc(100svh-8rem))] grid-rows-[auto_1fr] gap-8 rounded-[2rem] border p-7 sm:p-10 md:h-[31rem] md:min-h-0 md:grid-cols-12 md:p-12",
                    isLast ? "border-transparent surface-ink" : "border-line bg-raised",
                  )}
                >
                  <div className="flex items-start justify-between gap-6 md:col-span-12">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-display text-[clamp(3.25rem,7vw,5.5rem)] leading-[0.8] font-extrabold tracking-[-0.06em]",
                        isLast ? "text-signal" : "text-ink/12",
                      )}
                    >
                      {pad2(index + 1)}
                    </span>
                    <h3 className="pt-1 eyebrow text-subtle">{row.title}</h3>
                  </div>

                  <p
                    className={cn(
                      "self-end display-3",
                      index === 0 && profile.photo ? "md:col-span-8" : "md:col-span-10",
                    )}
                  >
                    <AccentedText text={row.text} variant={isLast ? "italic" : "marker"} />
                  </p>

                  {index === 0 && profile.photo ? (
                    <Portrait
                      sizes="(min-width: 768px) 14rem, 40vw"
                      className="w-36 self-end justify-self-start sm:w-44 md:col-span-3 md:col-start-10 md:w-full md:max-w-[14rem] md:justify-self-end"
                    />
                  ) : null}
                </article>
              </StickyStackItem>
            );
          })}
        </StickyStack>
      </div>
    </section>
  );
}
