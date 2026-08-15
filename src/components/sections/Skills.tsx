"use client";

import { gsap } from "gsap";
import { useScopeGsap } from "@/lib/hooks/useGsap";
import { TerminalLine } from "../ui/TerminalLine";
import { useRef } from "react";

const skills = [
  "Angular",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "React Native",
  "Java",
  "Spring Boot",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "REST APIs",
  "Docker",
  "GCP",
  "CI/CD",
  "Tailwind CSS",
  "Redux",
  "Firebase",
  "Git",
  "Jest",
];
const MAGNET_STRENGTH = 0.35;

function SkillsTag({ skill }: { skill: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    gsap.to(el, {
      x: dx * MAGNET_STRENGTH,
      y: dy * MAGNET_STRENGTH,
      rotateX: (-dy / rect.height) * 12,
      rotateY: (dx / rect.width) * 12,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  };
  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;

    gsap.to(el, {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  };

  return (
    <span
      ref={ref}
      data-skill-tag
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
      className="inline-block rounded-full border border-panel-border bg-panel px-5 py-2.5 font-mono text-sm text-muted transition-colors duration-200 hover:border-bio/50 hover:text-foreground"
    >
      {skill}
    </span>
  );
}

export function Skills() {
  const containerRef = useScopeGsap(({ container }) => {
    const heading = container.querySelectorAll("[data-reveal='heading']");
    const tags = container.querySelectorAll("[data-skill-tag]");

    gsap.set(heading, { opacity: 0, y: 28 });
    gsap.set(tags, { opacity: 0, scale: 0.85 });

    gsap.to(heading, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: container, start: "top 75% " },
    });

    gsap.to(heading, {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: "back.out(1.7)",
      scrollTrigger: { trigger: tags[0] ?? container, start: "top 85%" },
    });
  });

  return (
    <section id="skills" className="relative bg-panel/40 py-28 lg:py-36">
      <div ref={containerRef} className="mx-auto max-w-7xl px-6 lg:px-12">
        <div data-reveal="heading" className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-bio">
            Skills
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Tools I reach for.
          </h2>
          <p className="mt-6">
            <TerminalLine text="$ whoami --skills" className="font-mono text-sm text-bio" />
          </p>
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <SkillsTag key={skill} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
