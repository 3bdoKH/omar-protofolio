import { ArrowDownRight, Download } from "lucide-react";

import { ParallaxLayer } from "@/components/motion/parallax-layer";
import { SplitHeadline } from "@/components/motion/split-headline";
import { AccentedText } from "@/components/shared/accented-text";
import { AnchorLink } from "@/components/shared/anchor-link";
import { CodeWindow } from "@/components/shared/code-window";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { heroCode } from "@/content/projects";
import { honors } from "@/content/resume";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-parallax-root=""
      className="grain relative flex min-h-svh flex-col overflow-clip surface-ink"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint" />

      <div className="relative wrap grid flex-1 content-center gap-y-14 pt-30 pb-12 lg:grid-cols-12 lg:gap-x-8 lg:pt-36">
        <div className="relative z-10 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <StatusPill>{profile.availability}</StatusPill>
            <p className="eyebrow text-subtle">
              {profile.role} · {profile.location}
            </p>
          </div>

          <SplitHeadline
            as="h1"
            id="hero-title"
            text={profile.name}
            by="chars"
            trigger="load"
            className="mt-7 -ml-[0.05em] display-hero"
          />

          <p className="mt-8 max-w-[34rem] lead text-paper/85">
            <AccentedText text={profile.tagline} />
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <AnchorLink href="/#work">
                See selected work
                <ArrowDownRight
                  aria-hidden="true"
                  className="group-hover/button:translate-x-0.5 group-hover/button:translate-y-0.5"
                />
              </AnchorLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.cv.href} download={profile.cv.fileName}>
                Download CV
                <Download aria-hidden="true" className="group-hover/button:translate-y-0.5" />
              </a>
            </Button>
          </div>
        </div>

        <HeroCollage className="lg:col-span-5" />
      </div>

      <div className="relative wrap pb-8 sm:pb-10">
        <ul
          aria-label="Honors"
          className="grid grid-cols-3 border-t border-line pt-6 text-paper sm:pt-8"
        >
          {honors.map((honor) => (
            <li
              key={honor.title}
              className="min-w-0 pr-3 not-first:border-l not-first:border-line not-first:pl-3 sm:pr-6 sm:not-first:pl-8"
            >
              <span className="block font-display text-[clamp(1.75rem,4vw,3rem)] leading-none font-bold tracking-[-0.04em]">
                {honor.rank}
              </span>
              <span className="mt-2 block text-[0.8125rem] leading-snug text-paper/80 sm:text-sm">
                {honor.title}
              </span>
              <span className="mt-0.5 hidden font-mono text-[0.6875rem] text-subtle sm:block">
                {honor.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Real code from two projects plus the headline honor, on parallax layers. */
function HeroCollage({ className }: { className?: string }) {
  const [backend, frontend] = heroCode;
  const [topHonor] = honors;

  return (
    <div aria-hidden="true" className={cn("relative hidden min-h-[31rem] lg:block", className)}>
      <ParallaxLayer speed={0.05} className="absolute top-0 right-0 w-[90%]">
        <CodeWindow
          decorative
          size="sm"
          file={`${backend.project} / ${backend.file}`}
          meta="Node.js"
          code={backend.code}
        />
      </ParallaxLayer>
      <ParallaxLayer speed={0.16} className="absolute top-[47%] left-0 w-[82%]">
        <CodeWindow
          decorative
          size="sm"
          file={`${frontend.project} / ${frontend.file}`}
          meta="React"
          code={frontend.code}
        />
      </ParallaxLayer>
      <ParallaxLayer speed={0.3} className="absolute right-[1%] -bottom-[3%] w-[44%]">
        <div className="rotate-2 rounded-2xl bg-signal p-5 text-ink shadow-[0_30px_70px_-25px_rgb(0_0_0/0.9)]">
          <p className="eyebrow">{topHonor.title}</p>
          <p className="mt-3 font-display text-6xl leading-none font-extrabold tracking-[-0.05em]">
            {topHonor.rank}
          </p>
          <p className="mt-2 font-mono text-xs">{topHonor.detail}</p>
        </div>
      </ParallaxLayer>
    </div>
  );
}
