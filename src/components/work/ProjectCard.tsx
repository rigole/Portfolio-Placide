import type { ReactNode } from "react";
import { cardStyle, linkStyle, smallTitleStyle } from "./styles";

type ProjectCardProps = {
  name: string;
  text: string;
  stack: string;
  /** Screenshot or drawing, shown above the text. */
  visual: ReactNode;
  /** Short status, for a project without public code. */
  note?: string;
  code?: { href: string; label: string };
  /** Column span on large screens. */
  className: string;
};

/** A small project card: the visual on top, the text at the bottom. */
export function ProjectCard({ name, text, stack, visual, note, code, className }: ProjectCardProps) {
  return (
    <article
      className={`group ${cardStyle} flex flex-col justify-between gap-7 overflow-hidden px-6 py-8 min-[901px]:p-9 ${className}`}
    >
      {visual}
      {/* In front of the shadow of a tilted screenshot. */}
      <div className="relative">
        <h3 className={`mb-2 ${smallTitleStyle}`}>{name}</h3>
        <p className="mb-2.5 text-ice-muted">{text}</p>
        <p className="mb-1 font-semibold text-amber">{stack}</p>
        {note && <p className="text-ice-dim">{note}</p>}
        {code && (
          <a href={code.href} aria-label={`${code.label}: ${name}`} className={`py-2 ${linkStyle}`}>
            {code.label}
          </a>
        )}
      </div>
    </article>
  );
}
