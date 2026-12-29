"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { hero } from "@/content/hero";
import { useIsVisible } from "@/lib/hooks/useIsVisible";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/hooks/useMediaQuery";

const ParticleScene = dynamic(
  () => import("@/components/particles/ParticleScene").then((mod) => mod.ParticleScene),
  { ssr: false },
);

/** Time on each layer. It also sets the length of the bar's fill animation. */
const LAYER_MS = 5200;

const SCENE_VIEWS = {
  wide: { x: 0.45, y: 0.15, scale: 0.76, opacity: 1 },
  narrow: { x: 0, y: 0.3, scale: 0.42, opacity: 0.45 },
};

const focusStyle =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useIsVisible(sectionRef);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const [current, setCurrent] = useState(hero.layers.length - 1);
  const [playing, setPlaying] = useState(true);
  const touring = playing && visible && !reducedMotion;

  // One timer moves both the scene and the bar, so they cannot drift apart.
  useEffect(() => {
    if (!touring) return;
    const timer = setTimeout(() => setCurrent((current + 1) % hero.layers.length), LAYER_MS);
    return () => clearTimeout(timer);
  }, [touring, current]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[860px] flex-col bg-night font-body text-lg leading-[1.55] text-ice"
    >
      <div className="absolute inset-0">
        <div className="sticky top-0 h-svh max-h-full min-h-[420px]">
          <ParticleScene
            shape={hero.layers[current].shape}
            views={SCENE_VIEWS}
            active={visible}
            label={hero.sceneLabel}
          />
        </div>
      </div>
      {/* Darkens the scene behind the text: all over on small screens, on the left on large ones. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-night/60 min-[901px]:bg-transparent min-[901px]:bg-[linear-gradient(90deg,rgba(7,10,30,0.7)_0%,rgba(7,10,30,0)_46%)]"
      />

      <SiteHeader />

      <div className="relative flex flex-auto flex-col justify-center px-[5%] py-6">
        <h1 className="mb-6 font-heading text-[clamp(42px,7vw,98px)] leading-none font-semibold tracking-[-0.055em]">
          {hero.title[0]}
          <br />
          {hero.title[1]}
        </h1>
        <p className="mb-8 max-w-[470px] text-[21px] leading-normal text-pretty text-ice-muted">
          {hero.intro}
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a
            href={hero.primaryAction.href}
            className={`rounded-full bg-azure px-7 py-[15px] font-semibold text-white transition-colors hover:bg-azure-bright ${focusStyle}`}
          >
            {hero.primaryAction.label}
          </a>
          <a
            href={hero.secondaryAction.href}
            className={`rounded-full border border-control-edge bg-night/60 px-[27px] py-3.5 font-semibold transition-colors hover:text-amber ${focusStyle}`}
          >
            {hero.secondaryAction.label}
          </a>
        </div>
      </div>

      <div className="relative px-[5%] pb-7">
        <div className="grid grid-cols-2 gap-x-5 gap-y-2 min-[901px]:grid-cols-5">
          {hero.layers.map((layer, index) => {
            const isCurrent = index === current;
            return (
              <a
                key={layer.shape}
                href={layer.href}
                className={`block self-start py-2.5 hover:text-white ${focusStyle} ${
                  isCurrent ? "text-white" : "text-ice-dim"
                }`}
              >
                <span aria-hidden="true" className="mb-3.5 block h-0.5 overflow-hidden bg-track">
                  <span
                    className={`block h-0.5 origin-left bg-amber ${isCurrent ? "" : "scale-x-0"}`}
                    style={
                      isCurrent && touring
                        ? { animation: `layer-fill ${LAYER_MS}ms linear both` }
                        : undefined
                    }
                  />
                </span>
                <span className="block font-heading text-lg leading-[1.55] font-semibold">
                  {layer.name}
                </span>
                <span className="mt-0.5 block text-base leading-[1.4]">{layer.tools}</span>
              </a>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className={`mt-2.5 min-h-11 cursor-pointer text-base text-ice-dim motion-reduce:hidden ${focusStyle}`}
        >
          {playing ? hero.pause : hero.play}
        </button>
      </div>
    </section>
  );
}
