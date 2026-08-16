"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { useScopeGsap } from "@/lib/hooks/useGsap";

const SignalField = dynamic(
  () => import("@/components/three/SignalField").then((mod) => mod.SignalField),
  { ssr: false }
);

const links = [
  {
    label: "Email",
    value: "foplacide@gmail.com",
    href: "mailto:foplacide@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/rigole",
    href: "https://github.com/rigole",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/placide-rigole-foleu",
    href: "https://linkedin.com/in/placide-rigole-foleu",
  },
];

const MAGNET_STRENGTH = 0.25;

function ContactCard({ link }: { link: (typeof links)[number] }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const pingRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    gsap.to(el, {
      x: dx * MAGNET_STRENGTH,
      y: dy * MAGNET_STRENGTH,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseEnter = () => {
    const ping = pingRef.current;
    if (!ping) return;

    gsap.fromTo(
      ping,
      { scale: 1, opacity: 0.6 },
      { scale: 14, opacity: 0, duration: 0.8, ease: "power2.out", overwrite: "auto" }
    );
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;

    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  };

  return (
    <a
      ref={cardRef}
      href={link.href}
      target={link.label === "Email" ? undefined : "_blank"}
      rel={link.label === "Email" ? undefined : "noopener noreferrer"}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col items-center gap-1 overflow-hidden rounded-2xl border border-panel-border bg-deep-ink px-6 py-4 transition-colors hover:border-bio/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bio"
    >
      <span
        ref={pingRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bio opacity-0"
      />
      <span className="relative font-mono text-xs uppercase tracking-wider text-bio">
        {link.label}
      </span>
      <span className="relative text-sm text-muted transition-colors group-hover:text-foreground">
        {link.value}
      </span>
    </a>
  );
}

export function Contact() {
  const containerRef = useScopeGsap(({ container }) => {
    const elements = container.querySelectorAll("[data-reveal]");

    gsap.set(elements, { opacity: 0, y: 32 });
    gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: container, start: "top 75%" },
    });
  });

  return (
    <section id="contact" className="relative overflow-hidden py-28 lg:py-40">
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        aria-hidden="true"
      >
        <SignalField />
      </div>

      <div
        ref={containerRef}
        className="relative z-10 mx-auto max-w-4xl overflow-hidden rounded-3xl border border-panel-border bg-panel px-8 py-16 text-center sm:px-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(79,227,193,0.14),transparent_65%)]" />

        <span
          data-reveal
          className="relative font-mono text-xs uppercase tracking-[0.2em] text-bio"
        >
          Get In Touch
        </span>

        <h2
          data-reveal
          className="relative mt-6 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          Let&apos;s build something together.
        </h2>

        <p data-reveal className="relative mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
          Open to full-stack, mobile, and ML-adjacent opportunities — or
          just a conversation about a project you&apos;re working on.
        </p>

        <div
          data-reveal
          className="relative mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center"
        >
          {links.map((link) => (
            <ContactCard key={link.label} link={link} />
          ))}
        </div>
      </div>
    </section>
  );
}