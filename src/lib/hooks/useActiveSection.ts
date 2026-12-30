"use client";

import { useEffect, useState, type RefObject } from "react";
import { REDUCED_MOTION } from "./useMediaQuery";

/** How long a section must stay active before it counts, so a fast scroll skips it. */
const SETTLE_MS = 150;

/**
 * Id of the `section[id]` inside `ref` that crosses a line at 52% of the screen.
 * The browser reports only the crossings, so nothing runs on each scroll frame.
 * Below the last section, the last one stays active.
 */
export function useActiveSection(ref: RefObject<Element | null>, initialId: string): string {
  const [active, setActive] = useState(initialId);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const sections = [...container.querySelectorAll("section[id]")];
    const crossing = new Set<number>();
    let latest = 0;
    const activate = () => setActive(sections[latest].id);
    let timer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = sections.indexOf(entry.target);
          if (entry.isIntersecting) crossing.add(index);
          else crossing.delete(index);
        }
        // On an exact edge two sections can touch the line: keep the current one.
        if (crossing.has(latest)) return;
        // Nothing on the line means the page is past the end, maybe after a jump.
        const next = crossing.size ? [...crossing][0] : sections.length - 1;
        if (next === latest) return;
        latest = next;
        clearTimeout(timer);
        const instant = window.matchMedia(REDUCED_MOTION).matches;
        if (instant) activate();
        else timer = setTimeout(activate, SETTLE_MS);
      },
      { rootMargin: "-52% 0px -47.9% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ref]);

  return active;
}
