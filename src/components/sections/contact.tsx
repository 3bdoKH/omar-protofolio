import { ArrowUpRight, Download } from "lucide-react";

import { SplitHeadline } from "@/components/motion/split-headline";
import { CopyEmailButton } from "@/components/shared/copy-email-button";
import { ExternalLink } from "@/components/shared/external-link";
import { SectionLabel } from "@/components/shared/section-header";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { sections, sectionTitleId } from "@/content/sections";

const iconHover = "group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5";

/** Mailto and social links only: no form, no backend. */
export function Contact() {
  const { title, intro } = sections.contact;
  const { email, socials, cv } = profile;

  return (
    <section
      id="contact"
      aria-labelledby={sectionTitleId("contact")}
      className="grain relative overflow-clip surface-ink section-y"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint" />

      <div className="relative wrap">
        <SectionLabel section="contact" />
        <SplitHeadline
          as="h2"
          id={sectionTitleId("contact")}
          text={title}
          by="chars"
          className="mt-8 font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.88] font-extrabold tracking-[-0.05em]"
        />

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-14">
          <StatusPill>{profile.availability}</StatusPill>
          <p className="max-w-xl lead text-paper/80">{intro}</p>
        </div>

        <div className="mt-16 border-t border-line pt-10 md:mt-24 md:pt-14">
          <p className="eyebrow text-subtle">Write to me</p>
          <a
            href={`mailto:${email}`}
            className="group mt-5 inline-flex max-w-full items-center gap-[0.3em] font-display text-[clamp(1.125rem,5.2vw,4.5rem)] leading-tight font-semibold tracking-[-0.035em] transition-colors duration-300 hover:text-signal"
          >
            <span className="min-w-0 [overflow-wrap:anywhere] underline decoration-paper/20 decoration-[0.05em] underline-offset-[0.18em] transition-[text-decoration-color] duration-300 group-hover:decoration-signal">
              {email}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-[0.75em] shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-[0.08em] group-hover:-translate-y-[0.08em]"
            />
          </a>

          <div className="mt-10 flex flex-wrap gap-3">
            <CopyEmailButton email={email} />
            <Button asChild variant="outline">
              <ExternalLink href={socials.github.href}>
                {socials.github.label}
                <ArrowUpRight aria-hidden="true" className={iconHover} />
              </ExternalLink>
            </Button>
            <Button asChild variant="outline">
              <ExternalLink href={socials.linkedin.href}>
                {socials.linkedin.label}
                <ArrowUpRight aria-hidden="true" className={iconHover} />
              </ExternalLink>
            </Button>
            <Button asChild variant="outline">
              <a href={cv.href} download={cv.fileName}>
                Download CV
                <Download aria-hidden="true" className="group-hover/button:translate-y-0.5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
