"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

import { scrollToTarget } from "@/lib/scroll";

type AnchorLinkProps = Omit<ComponentProps<"a">, "href"> & { href: Route };

/**
 * Link to a homepage section ("/#work") or the top ("/").
 *
 * On the homepage it scrolls smoothly (through Lenis when it runs), updates
 * the hash and moves focus to the section. Anywhere else it is a normal
 * client-side navigation, and modified clicks (new tab, etc.) are untouched.
 */
export function AnchorLink({ href, onClick, ...props }: AnchorLinkProps) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || pathname !== "/") return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const [path, hash] = href.split("#");
    if (path !== "/") return;
    const target = hash ? document.getElementById(hash) : null;
    if (hash && !target) return;

    event.preventDefault();
    scrollToTarget(target ?? 0);
    window.history.pushState(null, "", hash ? `#${hash}` : "/");
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
