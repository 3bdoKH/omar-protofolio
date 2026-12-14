import { highlight } from "sugar-high";

import { WindowDots, windowSurface } from "@/components/shared/window-chrome";
import { cn } from "@/lib/utils";

type CodeWindowProps = {
  code: string;
  /** Title-bar label, usually the file path. */
  file: string;
  meta?: string;
  size?: "sm" | "md";
  lineNumbers?: boolean;
  /** Purely visual copies (hero collage): no tab stop. */
  decorative?: boolean;
  className?: string;
};

/**
 * Syntax-highlighted code, rendered on the server (sugar-high): the browser
 * receives plain spans and zero highlighting JavaScript.
 */
export function CodeWindow({
  code,
  file,
  meta,
  size = "md",
  lineNumbers = true,
  decorative = false,
  className,
}: CodeWindowProps) {
  return (
    <figure className={cn(windowSurface, className)}>
      <figcaption className="flex items-center gap-3 border-b border-paper/10 bg-paper/3 px-4 py-2.5">
        <WindowDots />
        <span className="truncate font-mono text-[0.75rem] text-paper/65">{file}</span>
        {meta ? (
          <span className="ml-auto shrink-0 font-mono text-[0.6875rem] text-steel">{meta}</span>
        ) : null}
      </figcaption>
      <pre
        // Scrollable regions must be reachable by keyboard.
        tabIndex={decorative ? undefined : 0}
        className={cn(
          "overflow-x-auto px-4 py-4 font-mono leading-[1.7]",
          size === "sm" ? "text-[0.71875rem]" : "text-[0.78125rem] sm:text-[0.8125rem]",
          lineNumbers && "code-lines",
        )}
      >
        <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
      </pre>
    </figure>
  );
}
