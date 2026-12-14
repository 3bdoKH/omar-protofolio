import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudy, NextCaseStudy } from "@/components/sections/case-study";
import { profile } from "@/content/profile";
import { getCaseStudy, getCaseStudyProjects, getNextCaseStudy } from "@/content/projects";

// Only the case studies exist; any other slug is a 404 at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudyProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  if (!project) return {};

  const path = `/projects/${project.slug}`;
  const title = `${project.name}: case study`;

  return {
    title,
    description: project.tagline,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: profile.name,
      title: `${title} — ${profile.name}`,
      description: project.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${profile.name}`,
      description: project.tagline,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getCaseStudy((await params).slug);
  if (!project) notFound();

  const next = getNextCaseStudy(project.slug);

  return (
    <main id="main" tabIndex={-1}>
      <CaseStudy project={project} />
      {next ? <NextCaseStudy project={next} /> : null}
    </main>
  );
}
