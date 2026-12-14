import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { SplitHeadline } from "@/components/motion/split-headline";
import { CodeWindow } from "@/components/shared/code-window";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const errorBody = `{
  "success": false,
  "status": 404,
  "message": "This page doesn't exist, or it has moved."
}`;

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="grain relative overflow-clip surface-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint" />

      <div className="relative wrap grid min-h-svh content-center gap-14 pt-32 pb-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow text-subtle">Error 404</p>
          <SplitHeadline
            as="h1"
            text="Nothing *here*."
            by="chars"
            trigger="load"
            className="mt-6 font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.9] font-extrabold tracking-[-0.05em]"
          />
          <p className="mt-8 max-w-md lead text-paper/80">
            The page you asked for doesn&apos;t exist, or it has moved.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft aria-hidden="true" className="group-hover/button:-translate-x-0.5" />
                Back to the homepage
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#work">See selected work</Link>
            </Button>
          </div>
        </div>

        <CodeWindow
          decorative
          file="response.json"
          meta="404 Not Found"
          code={errorBody}
          lineNumbers={false}
          className="lg:col-span-5 lg:col-start-8"
        />
      </div>
    </main>
  );
}
