"use client";

import { ArrowUp } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { scrollToTarget } from "@/lib/scroll";
import { cn } from "@/lib/utils";

/** Scrolls the current page to the top through the shared Lenis instance. */
export function BackToTop({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      className={cn(buttonVariants({ variant: "outline", size: "sm" }), className)}
    >
      Back to top
      <ArrowUp aria-hidden="true" className="group-hover/button:-translate-y-0.5" />
    </button>
  );
}
