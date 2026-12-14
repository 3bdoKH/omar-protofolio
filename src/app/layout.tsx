import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";

import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import { SkipLink } from "@/components/shared/skip-link";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const bricolage = localFont({
  src: "../assets/fonts/bricolage-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});
const geist = localFont({
  src: "../assets/fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "../assets/fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});
const instrumentSerif = localFont({
  src: "../assets/fonts/instrument-latin.woff2",
  variable: "--font-instrument",
  weight: "400",
  display: "swap",
  style: "italic",
});

const title = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: title, template: `%s — ${profile.name}` },
  description: profile.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.socials.github.href }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title,
    description: profile.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
  },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#101016",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        bricolage.variable,
        geist.variable,
        geistMono.variable,
        instrumentSerif.variable,
      )}
    >
      <body>
        <SkipLink />
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
        <SmoothScroll />
      </body>
    </html>
  );
}
