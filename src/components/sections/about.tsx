import { AccentedText } from "@/components/shared/accented-text";
import { Portrait } from "@/components/shared/portrait";
import { SectionHeader } from "@/components/shared/section-header";
import { profile } from "@/content/profile";
import { sectionTitleId } from "@/content/sections";

export function About() {
  const [intro, ...topics] = profile.about;
  return (
    <section
      id="about"
      aria-labelledby={sectionTitleId("about")}
      className="grain surface-paper section-y"
    >
      <div className="wrap">
        <SectionHeader section="about" />
        <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <Portrait
              sizes="(min-width: 768px) 12rem, 9rem"
              className="mb-6 aspect-square w-36 rounded-xl sm:w-48"
            />
            <p className="max-w-lg display-3">
              <AccentedText text={intro.text} variant="marker" />
            </p>
          </div>
          <dl className="grid content-start gap-x-9 gap-y-9 sm:grid-cols-2">
            {topics.map((topic) => (
              <div key={topic.title} className="border-t border-line pt-4">
                <dt className="mb-2 font-display text-xl font-bold tracking-tight">
                  {topic.title}
                </dt>
                <dd className="text-[1rem] leading-relaxed text-graphite">
                  <AccentedText text={topic.text} variant="marker" />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
