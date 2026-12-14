import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-mono text-[0.75rem] leading-none whitespace-nowrap",
  {
    variants: {
      variant: {
        outline: "border-line text-current",
        solid: "border-transparent bg-raised-2 text-current",
        signal: "border-transparent bg-signal text-ink",
      },
      size: {
        sm: "h-6 px-2.5",
        md: "h-7 px-3",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
