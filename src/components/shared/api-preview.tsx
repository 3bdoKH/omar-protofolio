import { highlight } from "sugar-high";

import { windowSurface } from "@/components/shared/window-chrome";
import type { SlotPreview } from "@/content/projects";
import { cn } from "@/lib/utils";

type ApiPreviewProps = {
  method: "GET" | "POST";
  path: string;
  status: string;
  body: string;
  slots?: readonly SlotPreview[];
  className?: string;
};

const slotStyles: Record<SlotPreview["state"], string> = {
  free: "border-signal/60 text-signal",
  booked: "border-paper/10 text-paper/35 line-through decoration-paper/35",
  blocked:
    "border-paper/10 text-paper/35 bg-[repeating-linear-gradient(135deg,rgb(237_234_226/0.07)_0_4px,transparent_4px_8px)]",
};

const slotLabel: Record<SlotPreview["state"], string> = {
  free: "available",
  booked: "booked",
  blocked: "blocked by owner",
};

/** A request line, its status, the slots it describes and the JSON body. */
export function ApiPreview({ method, path, status, body, slots, className }: ApiPreviewProps) {
  return (
    <figure className={cn(windowSurface, className)}>
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-paper/10 bg-paper/3 px-4 py-3 font-mono text-[0.75rem]">
        <span className="rounded-md bg-signal px-1.5 py-0.5 text-[0.6875rem] font-semibold text-ink">
          {method}
        </span>
        <span className="min-w-0 flex-1 truncate text-paper/80">{path}</span>
        <span className="inline-flex items-center gap-1.5 text-signal">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
          {status}
        </span>
      </figcaption>

      {slots ? (
        <ul className="flex flex-wrap gap-2 border-b border-paper/10 px-4 py-3.5">
          {slots.map((slot) => (
            <li
              key={slot.time}
              className={cn(
                "rounded-lg border px-2.5 py-1.5 font-mono text-[0.75rem] tabular-nums",
                slotStyles[slot.state],
              )}
            >
              {slot.time}
              <span className="sr-only">, {slotLabel[slot.state]}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <pre
        tabIndex={0}
        className="overflow-x-auto px-4 py-4 font-mono text-[0.75rem] leading-[1.7]"
      >
        <code dangerouslySetInnerHTML={{ __html: highlight(body) }} />
      </pre>
      <p className="border-t border-paper/10 px-4 py-2.5 font-mono text-[0.6875rem] text-steel">
        Example response · response shape from the real controller
      </p>
    </figure>
  );
}
