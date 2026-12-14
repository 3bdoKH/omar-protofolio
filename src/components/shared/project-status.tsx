import { StatusPill } from "@/components/shared/status-pill";
import { statusLabel, type ProjectStatus } from "@/content/projects";

const tone = {
  live: "on",
  "in-development": "pending",
  source: "off",
} as const satisfies Record<ProjectStatus, "on" | "pending" | "off">;

/** "Live", "In development" or "Code on GitHub", never overstated. */
export function ProjectStatus({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  return (
    <StatusPill tone={tone[status]} className={className}>
      {statusLabel[status]}
    </StatusPill>
  );
}
