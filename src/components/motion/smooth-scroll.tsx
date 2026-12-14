"use client";

import { useEffect } from "react";

import { loadMotionKit, prefersReducedMotion } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";

/**
 * Lenis smooth scrolling on <html>, driven by GSAP's ticker so ScrollTrigger
 * reads the same scroll position on the same frame. Skipped entirely for
 * prefers-reduced-motion, and on touch devices Lenis keeps native scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let disposed = false;
    let teardown: (() => void) | undefined;

    void Promise.all([import("lenis"), loadMotionKit()]).then(
      ([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (disposed) return;

        const lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
        const onTick = (time: number) => lenis.raf(time * 1000);

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);
        setLenis(lenis);

        teardown = () => {
          gsap.ticker.remove(onTick);
          lenis.destroy();
          setLenis(null);
        };
      },
    );

    return () => {
      disposed = true;
      teardown?.();
    };
  }, []);

  return null;
}
