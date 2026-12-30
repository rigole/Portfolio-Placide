"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { SceneView } from "@/components/particles/engine";
import type { ShapeName } from "@/components/particles/shapes";
import { Hero } from "@/components/sections/Hero";
import type { Dictionary } from "@/content/dictionary";
import type { Language } from "@/content/languages";
import { LAYERS, layerId } from "@/content/layers";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { useIsVisible } from "@/lib/hooks/useIsVisible";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/hooks/useMediaQuery";

const ParticleScene = dynamic(
  () => import("@/components/particles/ParticleScene").then((mod) => mod.ParticleScene),
  { ssr: false },
);

/** Time on each layer while the hero plays its tour. */
const TOUR_MS = 5200;

type Views = Record<"wide" | "narrow", SceneView>;

/**
 * Where the shape sits, from the design. `wide` is relative to the full screen.
 * `narrow` (up to 900px) is relative to the top half, which is all the scene has there.
 */
const HERO_VIEWS: Views = {
  wide: { x: 0.45, y: 0.15, scale: 0.76, opacity: 1, turn: 1 },
  narrow: { x: 0, y: -0.25, scale: 0.78, opacity: 0.45, turn: 1 },
};
const LAYER_VIEWS: Views = {
  wide: { x: 0.42, y: 0.05, scale: 0.76, opacity: 1, turn: 1 },
  narrow: { x: 0, y: -0.16, scale: 0.8, opacity: 1, turn: 1 },
};
/** Large and faint, behind the projects and the visitor cards. */
const BACKDROP_VIEWS: Views = {
  wide: { x: 0, y: 0, scale: 1.5, opacity: 0.3, turn: 1 },
  narrow: { x: 0, y: 0, scale: 1.5, opacity: 0.3, turn: 1 },
};
const CONTACT_VIEWS: Views = {
  wide: { x: 0, y: 0.2, scale: 1.25, opacity: 1, turn: 0.45, fitRatio: 1.45 },
  narrow: { x: 0, y: -0.2, scale: 0.85, opacity: 1, turn: 0.45 },
};

const GREETINGS: Record<Language, ShapeName> = { en: "hello", fr: "bonjour" };

/** What the scene shows in each section. */
function getScene(section: string, tourLayer: number, language: Language) {
  if (section === "top") return { shape: LAYERS[tourLayer], views: HERO_VIEWS };
  if (section === "contact") return { shape: GREETINGS[language], views: CONTACT_VIEWS };
  const layer = LAYERS.findIndex((_, index) => layerId(index) === section);
  if (layer >= 0) return { shape: LAYERS[layer], views: LAYER_VIEWS };
  return { shape: "vectors" as const, views: BACKDROP_VIEWS };
}

type StoryProps = {
  language: Language;
  dictionary: Dictionary;
  /** All the sections after the hero, rendered on the server. */
  children: ReactNode;
};

/**
 * The hero and every section after it, sharing one particle scene.
 * The scene is sticky inside this wrapper: it stays on screen to the end of the page.
 */
export function Story({ language, dictionary, children }: StoryProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const visible = useIsVisible(wrapperRef);
  const activeSection = useActiveSection(wrapperRef, "top");
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const [tourLayer, setTourLayer] = useState(LAYERS.length - 1);
  const [playing, setPlaying] = useState(true);

  const { shape, views } = getScene(activeSection, tourLayer, language);
  const touring = playing && activeSection === "top" && visible && !reducedMotion;

  // One timer moves both the scene and the hero bar, so they cannot drift apart.
  useEffect(() => {
    if (!touring) return;
    const timer = setTimeout(() => setTourLayer((tourLayer + 1) % LAYERS.length), TOUR_MS);
    return () => clearTimeout(timer);
  }, [touring, tourLayer]);

  return (
    <div
      ref={wrapperRef}
      className="relative isolate bg-night font-body text-lg leading-[1.55] text-ice"
    >
      {/*
        Small screens: top half, above the layer text, which slides under its soft edge.
        The hero and the sections after the layers stay in front of it.
        Large screens: full screen, behind the text.
      */}
      <div className="pointer-events-none absolute inset-0 z-10 min-[901px]:z-0">
        <div className="sticky top-0 h-[50svh] [mask-image:linear-gradient(to_bottom,#000_88%,transparent)] min-[901px]:h-svh min-[901px]:min-h-[420px] min-[901px]:[mask-image:none]">
          <ParticleScene
            shape={shape}
            views={views}
            active={visible}
            label={dictionary.sceneLabel}
          />
        </div>
      </div>

      <Hero
        language={language}
        dictionary={dictionary}
        currentLayer={tourLayer}
        fillMs={touring ? TOUR_MS : null}
        playing={playing}
        onTogglePlay={() => setPlaying((value) => !value)}
      />
      {children}
    </div>
  );
}
