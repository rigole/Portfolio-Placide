"use client";

import { useEffect, useRef } from "react";
import { REDUCED_MOTION, useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { createParticleEngine, type ParticleEngine, type SceneView } from "./engine";
import type { ShapeName } from "./shapes";

const PARTICLES = 15000;
const PARTICLES_SMALL_SCREEN = 7000;

type ParticleSceneProps = {
  shape: ShapeName;
  /** Position of the shape above 900px wide, and below. Define it outside render. */
  views: { wide: SceneView; narrow: SceneView };
  /** False stops all drawing (off screen, or hidden tab). */
  active: boolean;
  /** Text alternative for screen readers. */
  label: string;
};

/**
 * React wrapper around the particle engine. It fills its parent.
 * Load it with `ssr: false`. Without WebGL it simply stays empty.
 */
export function ParticleScene({ shape, views, active, label }: ParticleSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const still = useMediaQuery(REDUCED_MOTION);
  const wide = useMediaQuery("(min-width: 901px)");
  const view = wide ? views.wide : views.narrow;

  // This effect must stay first: the ones below need the engine it creates.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const destroy = () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
    const smallScreen = window.matchMedia("(max-width: 767px)").matches;
    engineRef.current = createParticleEngine(container, {
      particleCount: smallScreen ? PARTICLES_SMALL_SCREEN : PARTICLES,
      onContextLost: destroy,
    });
    if (!engineRef.current) return;

    const observer = new ResizeObserver(() => engineRef.current?.resize());
    observer.observe(container);
    const handlePointer = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / Math.min(window.innerHeight, 900)) * 2 - 1;
      engineRef.current?.setPointer(x, Math.min(1, y));
    };
    window.addEventListener("pointermove", handlePointer, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointer);
      destroy();
    };
  }, []);

  useEffect(() => {
    const canvas = engineRef.current?.canvas;
    canvas?.setAttribute("role", "img");
    canvas?.setAttribute("aria-label", label);
  }, [label]);
  useEffect(() => engineRef.current?.setStill(still), [still]);
  useEffect(() => engineRef.current?.setView(view), [view]);
  useEffect(() => engineRef.current?.setShape(shape), [shape]);
  useEffect(() => engineRef.current?.setActive(active), [active]);

  return <div ref={containerRef} className="h-full w-full" />;
}
