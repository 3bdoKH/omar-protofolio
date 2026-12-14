"use client";

import type { CSSProperties, ReactNode } from "react";

import { revealWhenInView } from "@/lib/in-view";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger offset in ms (keep the total under ~400 ms). */
  delay?: number;
  as?: "div" | "li" | "article";
};

/** Fades and lifts its content once, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  return (
    <Tag
      ref={revealWhenInView}
      data-reveal=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
