"use client";

import { useRef } from "react";

import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { DESKTOP_QUERY, MOTION_OK_QUERY } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * The timeline's spine: a dashed track with a solid line that draws down it
 * as the section scrolls (desktop only). The fill is a scaleY transform, so
 * it costs nothing to paint. Phones and reduced motion get the dashed track.
 */
export function ScrollPath({ className }: { className?: string }) {
  const pathRef = useRef<HTMLDivElement>(null);

  useScrollMotion(pathRef, ({ gsap, mm, scope }) => {
    mm.add(`${MOTION_OK_QUERY} and ${DESKTOP_QUERY}`, () => {
      const fill = scope.querySelector<HTMLElement>("[data-path-fill]");
      if (!fill) return;
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: scope, start: "top 75%", end: "bottom 55%", scrub: true },
        },
      );
    });
  });

  return (
    <div
      ref={pathRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute w-0.5", className)}
    >
      <span className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,var(--surface-line)_0_6px,transparent_6px_13px)]" />
      <span
        data-path-fill=""
        className="absolute inset-0 hidden origin-top bg-current lg:motion-safe:block"
      />
    </div>
  );
}
