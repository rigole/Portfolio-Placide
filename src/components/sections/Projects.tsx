"use client";

import { gsap } from "gsap";
import { useScopeGsap } from "@/lib/hooks/useGsap";
import { useRef } from "react";

type Project = {
  title: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  status?: "in-progress";
};

const projects: Project[] = [
  {
    title: "React Shop",
    description:
      "An e-commerce web app built with React — product browsing, cart, and checkout flow.",
    stack: ["React", "JavaScript", "firebase", "redux"],
    repoUrl: "https://github.com/rigole/react-shop",
    liveUrl: "https://react-shop-rigole.vercel.app",
  },
  {
    title: "Smart Finance",
    description:
      "An AI-powered personal finance dashboard: track income and expenses, set budgets, and get AI-generated spending insights.",
    stack: ["Angular", "Spring Boot", "PostgreSQL", "Docker", "OpenAI API"],
    repoUrl: "https://github.com/rigole/smart-finance",
    status: "in-progress",
  },
  {
    title: "DocuBot",
    description:
      "A Retrieval-Augmented Generation system that answers technical questions about Angular and Spring Boot, grounded in official docs with cited sources — built to learn embeddings, vector search, and LLM-based generation hands-on.",
    stack: ["Python", "sentence-transformers", "Chroma", "Groq", "Streamlit"],
    repoUrl: "https://github.com/rigole/angular-springboot-rag",
    liveUrl: "https://docubot-rag-isx5w8xqz4z2gmvgq57gxv.streamlit.app",
  },
  {
    title: "Task Board",
    description:
      "A Kanban-style task management app in the spirit of Trello — boards, drag-and-drop columns, task assignment, and JWT-based auth.",
    stack: ["React", "Spring Boot", "PostgreSQL", "Zustand"],
    repoUrl: "https://github.com/rigole/taskboard",
    liveUrl: "https://taskboard-umber-ten.vercel.app/",
    status: "in-progress",
  },
  {
    title: "Airbnb Lite",
    description:
      "A React Native booking app styled after Airbnb — browsing stays, map view, wishlist, and trip booking. Built step by step to learn mobile development on a real, complete app rather than a tutorial.",
    stack: ["React Native", "Expo", "TypeScript", "Zustand"],
    repoUrl: "https://github.com/rigole/airbnb-lite",
    status: "in-progress",
  },
];

const TILT_STRENGTH = 10;

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMouseMode = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card || !glare) return;

    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - py) * TILT_STRENGTH;
    const rotateY = (px - 0.5) * TILT_STRENGTH;

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to(glare, {
      opacity: 0.15,
      x: `${px * 100}%`,
      y: `${py * 100}%`,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card || !glare) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });

    gsap.to(glare, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  return (
    <div
      data-reveal="card"
      ref={cardRef}
      onMouseMove={handleMouseMode}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
      className="flex flex-col rounded-2xl border border-panel-border bg-panel p-8 transition-colors hover:border-bio/40"
    >
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-1/2 -top-1/2 h-[200%] w-[200%] opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(79, 227, 193, 0.35) 0%, transparent 60%)",
        }}
      />
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-xl font-semibold text-foreground">
          {project.title}
        </h3>
        {project.status === "in-progress" && (
          <span className="shrink-0 rounded-full border border-signal/40 bg-signal/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-signal">
            In Progress
          </span>
        )}
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-panel-border bg-deep-ink px-3 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-5 border-t border-panel-border pt-5">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bio"
        >
          View Code
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded font-mono text-xs uppercase tracking-wider text-bio transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bio"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const containerRef = useScopeGsap(({ container }) => {
    const heading = container.querySelectorAll("[data-reveal='heading']");
    const cards = container.querySelectorAll("[data-reveal='card']");

    gsap.set([...heading, ...cards], { opcaity: 0, y: 28 });

    gsap.to(heading, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: container, start: "top 75%" },
    });

    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: cards[0] ?? container, start: "top 85%" },
    });
  });

  return (
    <section id="projects" className="relative py-28 lg:py-36">
      <div ref={containerRef} className="mx-auto max-w-7xl px-6 lg:px-12">
        <div data-reveal="heading" className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-bio">
            Projects
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Things I&apos;ve built.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            A mix of finished products and projects still in motion — I build in
            public rather than only sharing polished results.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
