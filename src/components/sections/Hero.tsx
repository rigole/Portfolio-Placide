"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";

const NeuralNetwork = dynamic(
  () =>
    import("@/components/three/NeuralNetwork").then((mod) => mod.NeuralNetwork),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          Loading model…
        </span>
      </div>
    ),
  },
);

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-12">
        <div className="flex flex-col items-start gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-bio">
            Full-Stack &amp; Mobile Engineer
          </span>

          <div>
            <p className="font-mono text-sm text-muted">Hi, I&apos;m</p>
            <h1 className="mt-1 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Placide Rigole Foleu
            </h1>
          </div>

          <p className="max-w-lg text-xl font-medium leading-snug text-foreground/90 sm:text-2xl">
            Building products end-to-end — web, mobile, and the models behind
            them.
          </p>

          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            I design and ship full-stack and mobile applications, with a growing
            focus on applying machine learning to real products — not just
            experiments in a notebook.
          </p>

          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <Button href="#projects" variant="primary">
              View my work
            </Button>
            <Button href="#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>

        <div className="relative aspect-square w-full rounded-3xl border border-panel-border bg-panel">
          <div
            className="absolute inset-0 overflow-hidden rounded-3xl"
            aria-hidden="true"
          >
            <NeuralNetwork />
          </div>
          <span className="sr-only">
            Rotating 3D visualization of a feed-forward neural network, with
            light pulses traveling along connections between layers of nodes.
          </span>
        </div>
      </div>
    </section>
  );
}
