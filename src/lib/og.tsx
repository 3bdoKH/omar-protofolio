import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { profile } from "@/content/profile";

/**
 * Shared look of the generated social cards and icons (next/og). Satori only
 * understands inline styles and flexbox, so this file uses plain style objects.
 */

export const ogSize = { width: 1200, height: 630 };

export const ogColors = {
  ink: "#101016",
  ink3: "#292634",
  paper: "#f2eff8",
  signal: "#c4abff",
  steel: "#a8a3b7",
} as const;

const fontDir = join(process.cwd(), "src/assets/fonts");

/** Bricolage Grotesque from the repo (.woff: Satori cannot read .woff2). */
export async function loadOgFonts() {
  const [bold, extraBold] = await Promise.all([
    readFile(join(fontDir, "bricolage-grotesque-700.woff")),
    readFile(join(fontDir, "bricolage-grotesque-800.woff")),
  ]);
  return [
    { name: "Bricolage Grotesque", data: bold, weight: 700 as const, style: "normal" as const },
    {
      name: "Bricolage Grotesque",
      data: extraBold,
      weight: 800 as const,
      style: "normal" as const,
    },
  ];
}

type OgCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  footer: string;
};

export function OgCard({ eyebrow, title, description, footer }: OgCardProps) {
  const titleSize = title.length > 14 ? 112 : 148;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        backgroundColor: ogColors.ink,
        backgroundImage: `linear-gradient(${ogColors.ink3} 1px, transparent 1px), linear-gradient(90deg, ${ogColors.ink3} 1px, transparent 1px)`,
        backgroundSize: "72px 72px",
        color: ogColors.paper,
        fontFamily: "Bricolage Grotesque",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 999,
            backgroundColor: ogColors.signal,
            color: ogColors.ink,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: -1,
          }}
        >
          {profile.initials}
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, color: ogColors.steel, letterSpacing: 0.5 }}>
          {eyebrow}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            fontSize: titleSize,
            fontWeight: 800,
            lineHeight: 0.92,
            // Satori reads letter-spacing in px, not em.
            letterSpacing: -0.045 * titleSize,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.3,
            color: ogColors.paper,
            opacity: 0.78,
            maxWidth: 940,
          }}
        >
          {description}
        </div>
      </div>

      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, fontWeight: 700 }}
      >
        <div
          style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: ogColors.signal }}
        />
        {footer}
      </div>
    </div>
  );
}

/** The monogram on a lime tile: favicons, the Apple touch icon, the manifest. */
export function IconMark({ size, radius = 0 }: { size: number; radius?: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radius,
        backgroundColor: ogColors.signal,
        color: ogColors.ink,
        fontFamily: "Bricolage Grotesque",
        fontSize: Math.round(size * 0.44),
        fontWeight: 800,
        letterSpacing: -0.05 * Math.round(size * 0.44),
      }}
    >
      {profile.initials}
    </div>
  );
}
