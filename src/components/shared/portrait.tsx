import Image from "next/image";

import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

type PortraitProps = {
  sizes: string;
  className?: string;
};

/**
 * Duotone portrait: the photo in grayscale, tinted with the accent. Falls back
 * to a monogram when profile.photo is null, so the layout never breaks.
 */
export function Portrait({ sizes, className }: PortraitProps) {
  const { photo, initials, name } = profile;

  if (!photo) {
    return (
      <div
        role="img"
        aria-label={name}
        className={cn(
          "grid aspect-[4/5] place-items-center rounded-3xl bg-ink font-display text-6xl font-extrabold tracking-tight text-signal",
          className,
        )}
      >
        {initials}
      </div>
    );
  }

  return (
    <figure
      className={cn(
        "relative aspect-[4/5] overflow-clip rounded-3xl bg-ink ring-1 ring-ink/10",
        className,
      )}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        placeholder="blur"
        className="size-full object-cover contrast-[1.12] grayscale"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-signal mix-blend-multiply" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/10 mix-blend-screen" />
    </figure>
  );
}
