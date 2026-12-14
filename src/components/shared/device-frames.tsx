import { Lock } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

import { WindowDots } from "@/components/shared/window-chrome";
import { cn } from "@/lib/utils";

type FrameProps = {
  image: StaticImageData;
  alt: string;
  /** Must match the rendered width per breakpoint (next/image picks the file). */
  sizes: string;
  preload?: boolean;
  className?: string;
};

export function BrowserFrame({
  image,
  alt,
  sizes,
  host,
  preload,
  className,
}: FrameProps & { host: string }) {
  return (
    <figure
      className={cn(
        "overflow-clip rounded-2xl border border-paper/10 bg-ink-2 shadow-[0_32px_80px_-32px_rgb(0_0_0/0.85)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-paper/10 px-4 py-2.5">
        <WindowDots />
        <span className="mx-auto flex max-w-[70%] min-w-0 items-center gap-1.5 rounded-full bg-paper/6 px-3 py-1 font-mono text-[0.6875rem] text-paper/60">
          <Lock aria-hidden="true" className="size-3 shrink-0" />
          <span className="truncate">{host}</span>
        </span>
        <WindowDots className="invisible" />
      </div>
      <Image
        src={image}
        alt={alt}
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        className="h-auto w-full"
      />
    </figure>
  );
}

export function PhoneFrame({ image, alt, sizes, preload, className }: FrameProps) {
  return (
    <figure
      className={cn(
        "overflow-clip rounded-[1.6rem] border-[5px] border-ink-3 bg-ink-3 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.9)]",
        className,
      )}
    >
      <Image
        src={image}
        alt={alt}
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        className="aspect-[9/17] h-auto w-full rounded-[1.25rem] object-cover object-top"
      />
    </figure>
  );
}
