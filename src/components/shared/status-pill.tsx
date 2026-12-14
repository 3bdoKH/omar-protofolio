import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type StatusPillProps = {
  children: ReactNode;
  /** "on": lime dot (live/available); "pending": hollow dot; "off": muted. */
  tone?: "on" | "pending" | "off";
  className?: string;
};

export function StatusPill({ children, tone = "on", className }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[0.75rem] leading-none tracking-wide",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-2 shrink-0 rounded-full",
          tone === "on" && "bg-signal shadow-[0_0_0_4px_rgb(196_171_255/0.16)]",
          tone === "pending" && "border border-signal",
          tone === "off" && "bg-current opacity-40",
        )}
      />
      {children}
    </span>
  );
}
