import { useEffect, useEffectEvent, type RefObject } from "react";

import { loadMotionKit, type GsapMatchMedia, type MotionKit } from "@/lib/gsap";

type MotionContext<T extends HTMLElement> = MotionKit & {
  /** Scoped gsap.matchMedia(): everything created inside is reverted on unmount. */
  mm: GsapMatchMedia;
  scope: T;
};

/**
 * Runs a GSAP/ScrollTrigger setup for a component once GSAP has loaded.
 *
 * - GSAP is imported lazily (see lib/gsap.ts), never in the initial bundle.
 * - Setups register their animations through `mm.add(query, ...)`, so
 *   reduced-motion and breakpoint conditions are respected and every tween and
 *   ScrollTrigger is reverted when the query stops matching or on unmount.
 */
export function useScrollMotion<T extends HTMLElement>(
  scopeRef: RefObject<T | null>,
  setup: (context: MotionContext<T>) => void,
) {
  const runSetup = useEffectEvent(setup);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    let mm: GsapMatchMedia | undefined;
    let disposed = false;

    void loadMotionKit().then((kit) => {
      if (disposed) return;
      mm = kit.gsap.matchMedia(scope);
      runSetup({ ...kit, mm, scope });
    });

    return () => {
      disposed = true;
      mm?.revert();
    };
  }, [scopeRef]);
}
