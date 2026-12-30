"use client";

import type { MouseEvent } from "react";
import { LANGUAGE_PATHS, type Language } from "@/content/languages";

type LanguageLinkProps = {
  to: Language;
  label: string;
  className?: string;
  children: string;
};

/** Section in the middle of the screen. Ids are the same in both languages. */
function findCurrentSection(): string {
  const middle = window.innerHeight / 2;
  const current = [...document.querySelectorAll("section[id]")].find((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    return top <= middle && bottom > middle;
  });
  return current && current.id !== "top" ? current.id : "";
}

/** A normal link to the other language. On click, it also keeps the current section. */
export function LanguageLink({ to, label, className, children }: LanguageLinkProps) {
  const keepSection = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.hash = findCurrentSection();
  };

  return (
    <a
      href={LANGUAGE_PATHS[to]}
      hrefLang={to}
      lang={to}
      aria-label={label}
      onClick={keepSection}
      className={className}
    >
      {children}
    </a>
  );
}
