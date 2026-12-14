import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TechListProps = {
  tech: readonly string[];
  /** Show the first N, then "+K more". */
  limit?: number;
  variant?: "outline" | "solid";
  label?: string;
  className?: string;
};

export function TechList({
  tech,
  limit,
  variant = "outline",
  label = "Tech stack",
  className,
}: TechListProps) {
  const shown = limit ? tech.slice(0, limit) : tech;
  const hidden = tech.length - shown.length;

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {shown.map((item) => (
        <li key={item}>
          <Badge variant={variant}>{item}</Badge>
        </li>
      ))}
      {hidden > 0 ? (
        <li>
          <Badge variant={variant} className="text-subtle">
            +{hidden} more
          </Badge>
        </li>
      ) : null}
    </ul>
  );
}
