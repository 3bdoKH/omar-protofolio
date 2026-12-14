import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";

import { profile } from "@/content/profile";
import { getCaseStudy, getCaseStudyProjects, statusLabel } from "@/content/projects";
import { loadOgFonts, OgCard, ogSize } from "@/lib/og";

export const alt = `Case study by ${profile.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudyProjects().map(({ slug }) => ({ slug }));
}

export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  return new ImageResponse(
    <OgCard
      eyebrow={`Case study · ${project.kind}`}
      title={project.name}
      description={project.tagline}
      footer={`${statusLabel[project.status]} · ${profile.name}, ${profile.role}`}
    />,
    { ...size, fonts: await loadOgFonts() },
  );
}
