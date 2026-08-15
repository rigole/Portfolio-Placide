"use client";

import { useEffect, useState, useRef } from "react";

type TerminalLineProps = {
  text: string;
  className?: string;
  speed?: number;
};

export function TerminalLine({ text, className = "", speed = 35 }: TerminalLineProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync fallback when animation is disabled
      setVisibleChars(text.length);
      setDone(true);
      return;
    }

    const el = elementRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  useEffect(() => {
    if (!started || done) return;

    if (visibleChars >= text.length) {
      setDone(true);
      return;
    }

    const timeout = setTimeout(() => {
      setVisibleChars((v) => v + 1);
    }, speed);

    return () => clearTimeout(timeout);
  }, [started, visibleChars, text, speed, done]);

  return (
    <span ref={elementRef} className={className}>
      {text.slice(0, visibleChars)}
      <span
        className={`ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.1em] bg-bio align-middle ${
          done ? "animate-pulse" : ""
        }`}
        aria-hidden="true"
      />
    </span>
  );
}