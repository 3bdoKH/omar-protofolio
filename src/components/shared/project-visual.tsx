import { ApiPreview } from "@/components/shared/api-preview";
import { CodeWindow } from "@/components/shared/code-window";
import { BrowserFrame, PhoneFrame } from "@/components/shared/device-frames";
import type { ProjectPreview } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectVisualProps = {
  preview: ProjectPreview;
  /** `sizes` of the desktop screenshot (ignored for code and API previews). */
  sizes: string;
  /** `sizes` of the phone screenshot, about a quarter of the visual's width. */
  phoneSizes: string;
  preload?: boolean;
  className?: string;
};

/** Picks the right frame for a project: API call, code window or screenshots. */
export function ProjectVisual({
  preview,
  sizes,
  phoneSizes,
  preload,
  className,
}: ProjectVisualProps) {
  switch (preview.kind) {
    case "api":
      return (
        <ApiPreview
          method={preview.method}
          path={preview.path}
          status={preview.status}
          body={preview.body}
          slots={preview.slots}
          className={className}
        />
      );
    case "code":
      return <CodeWindow file={preview.file} code={preview.code} className={className} />;
    case "screenshots":
      return (
        <div className={cn("relative pr-[8%] pb-[6%]", className)}>
          <BrowserFrame
            image={preview.desktop}
            alt={preview.alt}
            host={preview.host}
            sizes={sizes}
            preload={preload}
          />
          {preview.mobile ? (
            <PhoneFrame
              image={preview.mobile}
              alt={preview.mobileAlt ?? ""}
              sizes={phoneSizes}
              className="absolute right-0 bottom-0 w-[24%]"
            />
          ) : null}
        </div>
      );
  }
}
