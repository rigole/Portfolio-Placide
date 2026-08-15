"use client";

import { gsap } from "gsap";
import dynamic from "next/dynamic";
import { useScopeGsap } from "@/lib/hooks/useGsap";

const TechField = dynamic(
  () => import("@/components/three/TechField").then((mod) => mod.TechField),
  { ssr: false }
);


const pillars = [
  {
    label: "01",
    title: "End-to-End Ownership",
    description:
      "From database schema to pixel-perfect UI, I like owning a feature the whole way through rather than working in a single layer of the stack.",
  },
  {
    label: "02",
    title: "Mobile-First Thinking",
    description:
      "Native and cross-platform mobile development taught me to design for constraints first — performance, offline states, and real devices, not just a browser tab.",
  },
  {
    label: "03",
    title: "ML-Curious Engineering",
    description:
      "I don't just consume ML APIs — I want to understand what's happening under the hood, and I'm actively building toward integrating real models into production apps.",
  },
];

export function About() {
  const containerRef = useScopeGsap(({ container }) => {
    const heading = container.querySelectorAll("[data-reveal='heading']");
    const cards = container.querySelectorAll("[data-reveal='card']");

    gsap.set([...heading, ...cards], { opacity: 0, y: 32 });

    gsap.to(heading, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: container, start: "top 75%" },
    });

    gsap.to(heading, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.15,
      scrollTrigger: { trigger: container, start: "top 60%" },
    });
  });

  return (
    <section id="about" className="relative overflow-hidden py-28 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-100">
        <TechField />
      </div>
      
      <div ref={containerRef} className="mx-auto max-w-7xl px-6 lg:px-12">
        <div data-reveal="heading" className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-bio">
            About Me
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            I build things that work end to end.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m a full-stack and mobile engineer who likes seeing a product
            through — from the API to the interface people actually touch.
            Lately, that curiosity has pulled me toward machine learning: not as
            a buzzword, but as another tool for building things that genuinely
            help people.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.label}
              data-reveal="card"
              className="rounded-2xl border border-panel-border bg-panel p-8 transition-colors hover:border-bio/40"
            >
              <span className="font-mono text-xs text-signal">
                {pillar.label}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
