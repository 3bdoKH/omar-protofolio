import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { absoluteUrl, getSiteUrl } from "@/lib/site";

/** schema.org Person: helps search engines connect the site to the profiles. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: getSiteUrl(),
    image: profile.photo ? absoluteUrl(profile.photo.src.src) : undefined,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressCountry: "EG" },
    affiliation: { "@type": "CollegeOrUniversity", name: "Kafr El-Sheikh University" },
    sameAs: [profile.socials.github.href, profile.socials.linkedin.href],
    knowsAbout: skillGroups.slice(0, 3).flatMap((group) => group.skills.slice(0, 6)),
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
