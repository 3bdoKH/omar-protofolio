import type Lenis from "lenis";

import { prefersReducedMotion } from "@/lib/gsap";

/**
 * The single Lenis instance (null when smooth scrolling is off, e.g. reduced
 * motion). SmoothScroll owns its lifecycle; everything else only reads it.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/**
 * Scrolls to an element (or offset) using Lenis when it is running and the
 * native API otherwise, then moves keyboard focus to the target so the next
 * Tab press continues from there.
 */
export function scrollToTarget(target: HTMLElement | number) {
  if (lenis && !prefersReducedMotion()) {
    lenis.scrollTo(target, { duration: 1.1 });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  const focusTarget = typeof target === "number" ? document.getElementById("main") : target;
  if (focusTarget) {
    if (!focusTarget.hasAttribute("tabindex")) focusTarget.setAttribute("tabindex", "-1");
    focusTarget.focus({ preventScroll: true });
  }
}
