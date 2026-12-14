import { ImageResponse } from "next/og";

import { IconMark, loadOgFonts } from "@/lib/og";

const ICON_SIZES = [32, 192, 512];

/** /icon/32 is the favicon; 192 and 512 are referenced by the web manifest. */
export function generateImageMetadata() {
  return ICON_SIZES.map((px) => ({
    id: String(px),
    size: { width: px, height: px },
    contentType: "image/png",
  }));
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const px = Number(await id);

  return new ImageResponse(<IconMark size={px} radius={px <= 32 ? Math.round(px * 0.22) : 0} />, {
    width: px,
    height: px,
    fonts: await loadOgFonts(),
  });
}
