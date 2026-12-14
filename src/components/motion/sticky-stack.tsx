"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { MOTION_OK_QUERY, STACK_DESKTOP_QUERY } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * "base": every screen. "desktop": wide *and* tall windows only, for cards
 * too tall to stick on laptops with short viewports or on phones.
 */
type StackFrom = "base" | "desktop";

const STICKY_QUERY: Record<StackFrom, string> = {
  base: MOTION_OK_QUERY,
  desktop: `${MOTION_OK_QUERY} and ${STACK_DESKTOP_QUERY}`,
};

// Full class names so Tailwind can see them.
const STICKY_CLASS: Record<StackFrom, string> = {
  base: "motion-safe:sticky",
  desktop: "stack-desktop:motion-safe:sticky",
};

type StickyStackProps = {
  children: ReactNode;
  className?: string;
  /** Sticky offset of the first card (any CSS length). */
  top?: string;
  /** Extra offset per card, so earlier cards peek out above the next one. */
  step?: string;
  /** Smallest scale a covered card shrinks to. */
  minScale?: number;
  /** Where cards stick; elsewhere they read top to bottom in normal flow. */
  from?: StackFrom;
  label?: string;
};

/**
 * Cards stick and stack; each covered card scales down and dims as the
 * next ones slide over it. Only transform and opacity are animated.
 */
export function StickyStack({
  children,
  className,
  top = "6rem",
  step = "1.25rem",
  minScale = 0.88,
  from = "base",
  label,
}: StickyStackProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useScrollMotion(listRef, ({ gsap, mm, scope }) => {
    mm.add(STICKY_QUERY[from], () => {
      const items = Array.from(scope.querySelectorAll<HTMLElement>(":scope > [data-stack-item]"));
      const last = items.at(-1);
      if (!last || items.length < 2) return;

      // Sticky elements report their *stuck* position, so derive each card's
      // natural position from the (non-sticky) list and the layout heights.
      const naturalTop = (index: number) => {
        const gap = parseFloat(getComputedStyle(scope).rowGap) || 0;
        let y = scope.getBoundingClientRect().top + window.scrollY;
        for (let i = 0; i < index; i++) y += (items[i]?.offsetHeight ?? 0) + gap;
        return y;
      };
      const stickyTop = (element: HTMLElement) => parseFloat(getComputedStyle(element).top) || 0;
      const stackArrives = () => naturalTop(items.length - 1) - stickyTop(last);

      items.slice(0, -1).forEach((item, index) => {
        const card = item.querySelector<HTMLElement>("[data-stack-card]");
        const shade = item.querySelector<HTMLElement>("[data-stack-shade]");
        if (!card) return;

        const depth = items.length - 1 - index;
        const timeline = gsap.timeline({
          scrollTrigger: {
            start: () => naturalTop(index + 1) - window.innerHeight,
            end: stackArrives,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        timeline.to(
          card,
          { scale: Math.max(minScale, 1 - depth * 0.04), ease: "none", transformOrigin: "50% 0%" },
          0,
        );
        if (shade) timeline.to(shade, { opacity: Math.min(0.32, depth * 0.11), ease: "none" }, 0);
      });
    });
  });

  return (
    <ol
      ref={listRef}
      aria-label={label}
      className={cn("flex flex-col gap-6 md:gap-8", className)}
      style={{ "--stack-top": top, "--stack-step": step } as CSSProperties}
    >
      {children}
    </ol>
  );
}

type StickyStackItemProps = {
  children: ReactNode;
  index: number;
  from?: StackFrom;
  className?: string;
  /** Classes for the card wrapper; give it the card's border radius. */
  cardClassName?: string;
};

export function StickyStackItem({
  children,
  index,
  from = "base",
  className,
  cardClassName,
}: StickyStackItemProps) {
  return (
    <li
      data-stack-item=""
      className={cn(STICKY_CLASS[from], className)}
      style={{ top: `calc(var(--stack-top) + ${index} * var(--stack-step))` }}
    >
      <div data-stack-card="" className={cn("relative overflow-clip", cardClassName)}>
        {children}
        <div
          data-stack-shade=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink opacity-0"
        />
      </div>
    </li>
  );
}
