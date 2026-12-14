import { ImageResponse } from "next/og";

import { profile } from "@/content/profile";
import { loadOgFonts, OgCard, ogSize } from "@/lib/og";
import { stripAccents } from "@/lib/split-text";

export const alt = `${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <OgCard
      eyebrow={`${profile.role} · ${profile.location}`}
      title={profile.name}
      description={stripAccents(profile.tagline)}
      footer={`${profile.availability} · github.com/${profile.socials.github.handle}`}
    />,
    { ...size, fonts: await loadOgFonts() },
  );
}
