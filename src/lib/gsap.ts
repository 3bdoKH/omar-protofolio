/**
 * GSAP + ScrollTrigger, loaded on demand.
 *
 * Nothing here is imported statically by a component, so the animation
 * libraries never sit in the initial bundle: they download after hydration,
 * once, and every motion primitive shares the same registered instance.
 * (Type-only imports are erased at build time.)
 */
import type { gsap } from "gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";

export type Gsap = typeof gsap;
export type ScrollTriggerStatic = typeof ScrollTrigger;
export type GsapMatchMedia = ReturnType<Gsap["matchMedia"]>;
export type MotionKit = { gsap: Gsap; ScrollTrigger: ScrollTriggerStatic };

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_QUERY = "(min-width: 1024px)";
/** A desktop window tall enough for a whole sticky project card. Keep in sync with `stack-desktop` in globals.css. */
export const STACK_DESKTOP_QUERY = "(min-width: 1024px) and (min-height: 760px)";

let kit: Promise<MotionKit> | undefined;

export function loadMotionKit(): Promise<MotionKit> {
  kit ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
    ([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      // Mobile URL bars resizing the viewport should not trigger a full refresh.
      ScrollTrigger.config({ ignoreMobileResize: true });
      return { gsap, ScrollTrigger };
    },
  );
  return kit;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
