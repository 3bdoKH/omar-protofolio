import type { Metadata } from "next";

import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Resume } from "@/components/sections/resume";
import { TechStack } from "@/components/sections/tech-stack";
import { PersonJsonLd } from "@/components/shared/json-ld";

// Only the canonical: an openGraph object here would replace the layout's whole one.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Resume />
      <Contact />
      <PersonJsonLd />
    </main>
  );
}
