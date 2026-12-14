"use client";

import { Download, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { AnchorLink } from "@/components/shared/anchor-link";
import { buttonVariants } from "@/components/ui/button";
import { navLinks, profile } from "@/content/profile";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn, pad2 } from "@/lib/utils";

const MENU_ID = "site-menu";

/**
 * Floating navigation island. Desktop shows the links inline; phones get a
 * native Popover API menu (light dismiss, Esc and top layer for free).
 */
export function Navbar() {
  const pathname = usePathname();
  const active = useActiveSection(
    navLinks.map((link) => link.id),
    pathname === "/",
  );
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => menuRef.current?.hidePopover();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-paper/10 bg-ink/85 p-1.5 text-paper shadow-[0_14px_40px_-18px_rgb(0_0_0/0.75)] backdrop-blur-xl backdrop-saturate-150"
      >
        {/* The accessible name starts with the visible "OG" (WCAG 2.5.3, label in name). */}
        <AnchorLink
          href="/"
          className="grid size-10 place-items-center rounded-full bg-paper font-display text-[0.8125rem] font-extrabold tracking-tight text-ink transition-colors duration-200 hover:bg-signal"
        >
          {profile.initials}
          <span className="sr-only">, {profile.name}, home</span>
        </AnchorLink>

        <ul className="hidden items-center px-1 md:flex">
          {navLinks.map((link) => {
            const current = active === link.id;
            return (
              <li key={link.id}>
                <AnchorLink
                  href={`/#${link.id}`}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "relative flex h-10 items-center rounded-full px-3.5 text-sm transition-colors duration-200 lg:px-4",
                    current ? "text-paper" : "text-paper/65 hover:text-paper",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1/2 left-1 size-1.5 -translate-y-1/2 rounded-full bg-signal transition-[opacity,scale] duration-300 ease-out-expo lg:left-1.5",
                      current ? "scale-100 opacity-100" : "scale-0 opacity-0",
                    )}
                  />
                  {link.label}
                </AnchorLink>
              </li>
            );
          })}
        </ul>

        <AnchorLink
          href="/#contact"
          className={cn(buttonVariants({ size: "sm" }), "hidden h-10 md:inline-flex")}
        >
          Let&apos;s talk
        </AnchorLink>

        <button
          type="button"
          popoverTarget={MENU_ID}
          className="flex h-10 items-center gap-2 rounded-full pr-4 pl-3.5 text-sm transition-colors hover:bg-paper/10 md:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-4" />
          ) : (
            <Menu aria-hidden="true" className="size-4" />
          )}
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      <div
        ref={menuRef}
        id={MENU_ID}
        popover="auto"
        onToggle={(event) => setMenuOpen(event.newState === "open")}
        className="site-menu md:hidden"
      >
        <nav
          aria-label="Mobile"
          className="pointer-events-auto rounded-[1.75rem] border border-paper/10 bg-ink-2 p-2 text-paper shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]"
        >
          <ul>
            {navLinks.map((link, index) => (
              <li key={link.id}>
                <AnchorLink
                  href={`/#${link.id}`}
                  onClick={closeMenu}
                  aria-current={active === link.id ? "true" : undefined}
                  className="flex items-baseline justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-semibold tracking-tight transition-colors hover:bg-paper/5 aria-[current]:text-signal"
                >
                  {link.label}
                  <span className="font-mono text-xs text-steel">{pad2(index + 1)}</span>
                </AnchorLink>
              </li>
            ))}
          </ul>
          <a
            href={profile.cv.href}
            download={profile.cv.fileName}
            onClick={closeMenu}
            className={cn(buttonVariants({ size: "lg" }), "mt-2 w-full")}
          >
            Download CV
            <Download aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
