import { useEffect, useState } from "react";

/**
 * Returns the id of the section crossing the middle of the viewport, or null.
 * Used by the navbar to mark the current section (scroll spy).
 */
export function useActiveSection(ids: readonly string[], enabled = true): string | null {
  const [active, setActive] = useState<string | null>(null);
  // A string key keeps the effect stable when callers pass a fresh array.
  const key = enabled ? ids.join("|") : "";

  useEffect(() => {
    if (!key) return;
    const order = key.split("|");
    const intersecting = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }
        setActive(order.find((id) => intersecting.has(id)) ?? null);
      },
      // A thin band around the vertical middle of the viewport.
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const id of order) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [key]);

  return enabled ? active : null;
}
