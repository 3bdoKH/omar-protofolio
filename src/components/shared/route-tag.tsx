import { cn } from "@/lib/utils";

type RouteTagProps = {
  method: "GET" | "POST";
  path: string;
  className?: string;
};

/** "GET /about": section labels styled as API routes. */
export function RouteTag({ method, path, className }: RouteTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-normal normal-case",
        className,
      )}
    >
      <span className="rounded-md bg-ink px-1.5 py-0.5 text-[0.6875rem] font-semibold text-signal ring-1 ring-paper/10">
        {method}
      </span>
      <span>{path}</span>
    </span>
  );
}
