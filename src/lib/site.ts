/**
 * Canonical origin of the deployed site, without a trailing slash.
 *
 * 1. NEXT_PUBLIC_SITE_URL (set it on Vercel to the production domain)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (provided by Vercel automatically)
 * 3. http://localhost:3000 for local development
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

/** Resolves a site-relative path ("/projects/x") to an absolute URL. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, `${getSiteUrl()}/`).toString();
}
