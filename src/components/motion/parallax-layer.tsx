"use client";

import { useRef, type ReactNode } from "react";

import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { DESKTOP_QUERY, MOTION_OK_QUERY } from "@/lib/gsap";

type ParallaxLayerProps = {
  children: ReactNode;
  className?: string;
  /** Fraction of the viewport height the layer travels while its root scrolls out. */
  speed?: number;
};

/**
 * Moves its content against the scroll while the nearest [data-parallax-root]
 * scrolls out of view. Desktop only; static under reduced motion.
 */
export function ParallaxLayer({ children, className, speed = 0.15 }: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useScrollMotion(layerRef, ({ gsap, mm, scope }) => {
    mm.add(`${MOTION_OK_QUERY} and ${DESKTOP_QUERY}`, () => {
      const root = scope.closest<HTMLElement>("[data-parallax-root]") ?? scope;
      gsap.to(scope, {
        y: () => -speed * window.innerHeight,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });
  });

  return (
    <div ref={layerRef} className={className}>
      {children}
    </div>
  );
}
