import { BackToTop } from "@/components/shared/back-to-top";
import { ExternalLink } from "@/components/shared/external-link";
import { profile } from "@/content/profile";

// Evaluated at build time; the site is static and rebuilt on every deploy.
const YEAR = new Date().getFullYear();

export function Footer() {
  const { github, linkedin } = profile.socials;

  return (
    <footer className="relative overflow-clip border-t border-line surface-ink">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-subtle">
          © {YEAR} {profile.name}. Built with Next.js, Tailwind CSS and GSAP.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <ul className="flex gap-6 text-sm">
            <li>
              <ExternalLink href={github.href} className="link-underline">
                {github.label}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={linkedin.href} className="link-underline">
                {linkedin.label}
              </ExternalLink>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="link-underline">
                Email
              </a>
            </li>
          </ul>
          <BackToTop />
        </div>
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[3.5vw] text-center font-display text-[15.5vw] leading-[0.8] font-extrabold tracking-[-0.05em] whitespace-nowrap text-paper/[0.05] select-none"
      >
        {profile.name}
      </p>
    </footer>
  );
}
