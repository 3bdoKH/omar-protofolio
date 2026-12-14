import { ImageResponse } from "next/og";

import { IconMark, loadOgFonts } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so the tile stays square.
export default async function AppleIcon() {
  return new ImageResponse(<IconMark size={size.width} />, {
    ...size,
    fonts: await loadOgFonts(),
  });
}
