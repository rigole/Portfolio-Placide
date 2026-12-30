"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { PROJECTS } from "@/content/projects";
import { useIsVisible } from "@/lib/hooks/useIsVisible";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { createDocubotMap, type DocubotMap } from "./docubot-map";
import { DOCUBOT_QUESTIONS } from "./docubot-questions";
import { cardStyle, largeTitleStyle, linkStyle } from "./styles";

const RESULTS_SHOWN = 3;

/** DocuBot: pick a question, see the search on the map and its results in the list. */
export function DocubotCard({ text }: { text: Dictionary["work"] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<DocubotMap | null>(null);
  const visible = useIsVisible(canvasRef);
  const still = useMediaQuery(REDUCED_MOTION);
  const [selected, setSelected] = useState(0);

  // This effect must stay first: the ones below need the map it creates.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const map = createDocubotMap(canvas);
    mapRef.current = map;
    const observer = new ResizeObserver(() => map?.resize());
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      map?.destroy();
      mapRef.current = null;
    };
  }, []);
  useEffect(() => mapRef.current?.setStill(still), [still]);
  useEffect(() => mapRef.current?.setQuestion(DOCUBOT_QUESTIONS[selected]), [selected]);
  useEffect(() => mapRef.current?.setActive(visible), [visible]);

  return (
    <article className={`${cardStyle} flex flex-col overflow-hidden min-[901px]:col-span-12 min-[901px]:flex-row`}>
      <div className="relative min-h-[420px] min-w-0 min-[901px]:min-h-[540px] min-[901px]:flex-[1.5_1_0]">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={text.docubot.mapLabel}
          className="absolute inset-0 block h-full w-full"
        />
        <p className="pointer-events-none absolute right-6 bottom-6 left-6 text-base text-ice-dim min-[901px]:right-8 min-[901px]:left-9">
          {text.docubot.mapCaption} <span className="text-source-angular">Angular</span>,{" "}
          <span className="text-source-boot">Spring Boot</span>,{" "}
          <span className="text-amber">Spring Framework</span>.
        </p>
      </div>
      <div className="min-w-0 px-6 py-8 min-[901px]:flex-[1_1_0] min-[901px]:px-9 min-[901px]:py-10">
        <h3 className={`mb-2.5 ${largeTitleStyle}`}>{PROJECTS.docubot.name}</h3>
        <p className="mb-5 text-ice-muted">{text.docubot.text}</p>
        <div className="grid gap-2">
          {DOCUBOT_QUESTIONS.map(({ question }, index) => (
            <button
              key={question}
              type="button"
              lang="en"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={`min-h-12 cursor-pointer rounded-[14px] border px-[18px] py-[11px] text-left text-[17px] leading-[1.35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber ${
                index === selected
                  ? "border-azure bg-azure font-semibold"
                  : "border-media-edge hover:border-ice-dim"
              }`}
            >
              {question}
            </button>
          ))}
        </div>
        <p className="mt-[18px] mb-1.5 text-base text-ice-dim">{text.docubot.results}</p>
        <ol aria-live="polite" className="mb-3.5">
          {DOCUBOT_QUESTIONS[selected].results.slice(0, RESULTS_SHOWN).map((result) => (
            <li
              key={result.index}
              className="flex gap-3.5 border-t border-card-edge py-[9px] text-[17px] leading-[1.4]"
            >
              <strong className="flex-[0_0_48px] font-semibold text-amber">{result.score}%</strong>
              <span lang="en">{result.title}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-x-[26px] gap-y-1">
          <a href={PROJECTS.docubot.live} className={`py-2.5 ${linkStyle}`}>
            {text.tryLive}
          </a>
          <a
            href={PROJECTS.docubot.code}
            aria-label={`${text.viewCode}: ${PROJECTS.docubot.name}`}
            className={`py-2.5 ${linkStyle}`}
          >
            {text.viewCode}
          </a>
        </div>
      </div>
    </article>
  );
}
