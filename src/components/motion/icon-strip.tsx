"use client";

import { useRef, type ReactNode } from "react";

import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { MOTION_OK_QUERY } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type IconStripProps = {
  /** <li> items, rendered on the server. */
  children: ReactNode;
  className?: string;
};

/**
 * A row of marks that slides horizontally in step with its section's scroll
 * progress: one pass, no loop. Under reduced motion it wraps and stays put.
 * Decorative: the same technologies are listed as text right below it.
 */
export function IconStrip({ children, className }: IconStripProps) {
  const stripRef = useRef<HTMLDivElement>(null);

  useScrollMotion(stripRef, ({ gsap, mm, scope }) => {
    mm.add(MOTION_OK_QUERY, () => {
      const track = scope.querySelector<HTMLElement>("[data-strip-track]");
      if (!track) return;
      const section = scope.closest<HTMLElement>("section") ?? scope;
      const distance = () => Math.max(0, track.scrollWidth - scope.clientWidth);

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
    });
  });

  return (
    <div
      ref={stripRef}
      aria-hidden="true"
      className={cn("overflow-x-clip fade-x motion-reduce:mask-none", className)}
    >
      <ul
        data-strip-track=""
        className="flex w-max items-center gap-4 px-[clamp(1.25rem,4vw,3rem)] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center sm:gap-5"
      >
        {children}
      </ul>
    </div>
  );
}
