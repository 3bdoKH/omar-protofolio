import { cn } from "@/lib/utils";

/** The three "traffic light" dots of a window title bar. */
export function WindowDots({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex shrink-0 gap-1.5", className)}>
      <span className="size-2.5 rounded-full bg-paper/15" />
      <span className="size-2.5 rounded-full bg-paper/15" />
      <span className="size-2.5 rounded-full bg-paper/15" />
    </span>
  );
}

/** Shared look of every dark "window": code, API responses, browsers. */
export const windowSurface =
  "code-theme overflow-clip rounded-2xl border border-paper/10 bg-[#101216] text-paper shadow-[0_32px_80px_-32px_rgb(0_0_0/0.85)]";
