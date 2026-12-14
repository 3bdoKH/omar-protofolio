import { prefersReducedMotion } from "@/lib/gsap";

/**
 * One shared IntersectionObserver for every one-shot reveal on the page
 * (split headlines, staggered cards). An element is switched to
 * data-state="hidden" only if it starts below the fold, so nothing the
 * visitor has already seen ever disappears. CSS does the actual animation.
 */

let observer: IntersectionObserver | undefined;

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.state = "play";
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  return observer;
}

function isInViewport(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

/** A ref callback: returns a cleanup function (React 19) when it observes. */
export function revealWhenInView(element: HTMLElement | null): (() => void) | undefined {
  if (!element || prefersReducedMotion() || isInViewport(element)) return;

  element.dataset.state = "hidden";
  const io = getObserver();
  io.observe(element);
  return () => io.unobserve(element);
}
