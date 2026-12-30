import { DOCUBOT_VECTORS } from "@/components/particles/docubot-vectors";
import type { DocubotQuestion } from "./docubot-questions";

export type DocubotMap = {
  /** Shows a question and links it to its closest passages. */
  setQuestion: (question: DocubotQuestion) => void;
  /** Draw only while active. */
  setActive: (active: boolean) => void;
  /** Still mode: one image on demand, no movement. */
  setStill: (still: boolean) => void;
  resize: () => void;
  destroy: () => void;
};

/** Angular, Spring Boot, Spring Framework. The same colours are in the caption. */
const SOURCE_COLOURS = ["98,208,255", "134,128,255", "255,194,77"];
const MAX_PIXEL_RATIO = 2;
const TILT = 0.32;
/** The animation starts at a moment where the map shows a good angle. */
const START_SECONDS = 6;

/** Draws DocuBot's 401 passages as a turning 3D map on a normal 2D canvas. */
export function createDocubotMap(canvas: HTMLCanvasElement): DocubotMap | null {
  const context = canvas.getContext("2d");
  if (!context) return null;

  let question: DocubotQuestion | null = null;
  let questionStart = -Infinity;
  let clock = START_SECONDS;
  let lastFrame = 0;
  let animationFrame = 0;
  let active = false;
  let still = false;
  let pixelRatio = 1;

  const circle = (x: number, y: number, radius: number) => {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
  };

  const draw = () => {
    const width = canvas.width / pixelRatio;
    const height = canvas.height / pixelRatio;
    if (!question || !width || !height) return;

    const time = still ? START_SECONDS : clock;
    const cosTurn = Math.cos(time * 0.16);
    const sinTurn = Math.sin(time * 0.16);
    const cosTilt = Math.cos(TILT);
    const sinTilt = Math.sin(TILT);
    const size = Math.min(width * 0.38, height * 0.44);
    /** From map coordinates to the screen. `near` grows as the point gets closer. */
    const project = (px: number, py: number, pz: number) => {
      const x = px / 99;
      const y = py / 99;
      const z = pz / 99;
      const turnedX = x * cosTurn + z * sinTurn;
      const turnedZ = z * cosTurn - x * sinTurn;
      const near = 3.2 / (3.2 - (turnedZ * cosTilt + y * sinTilt));
      return {
        x: width / 2 + turnedX * size * near,
        y: height * 0.46 - (y * cosTilt - turnedZ * sinTilt) * size * near,
        near,
      };
    };
    const projectPassage = (index: number) =>
      project(
        DOCUBOT_VECTORS[index * 4],
        DOCUBOT_VECTORS[index * 4 + 1],
        DOCUBOT_VECTORS[index * 4 + 2],
      );

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    for (let index = 0; index < DOCUBOT_VECTORS.length / 4; index++) {
      const { x, y, near } = projectPassage(index);
      const light = Math.max(0.25, Math.min(1, (near - 0.7) * 1.5));
      const colour = SOURCE_COLOURS[DOCUBOT_VECTORS[index * 4 + 3]];
      context.fillStyle = `rgba(${colour},${0.14 * light})`;
      circle(x, y, 8 * near);
      context.fill();
      context.fillStyle = `rgba(${colour},${0.4 + 0.6 * light})`;
      circle(x, y, 2.4 * near);
      context.fill();
    }

    // Lines grow one after the other, from the question to its closest passages.
    const start = project(...question.position);
    const age = still ? Infinity : clock - questionStart;
    question.results.forEach(({ index }, order) => {
      const progress = Math.max(0, Math.min(1, age * 1.6 - order * 0.22));
      if (!progress) return;
      const end = projectPassage(index);
      context.strokeStyle = "rgba(255,255,255,.85)";
      context.lineWidth = 1.6;
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(
        start.x + (end.x - start.x) * progress,
        start.y + (end.y - start.y) * progress,
      );
      context.stroke();
      if (progress < 1) return;
      context.fillStyle = "rgba(255,255,255,.22)";
      circle(end.x, end.y, 13);
      context.fill();
      context.fillStyle = "#FFFFFF";
      circle(end.x, end.y, 5);
      context.fill();
    });

    const pulse = still ? 0.4 : (time * 0.7) % 1;
    context.strokeStyle = `rgba(255,255,255,${1 - pulse})`;
    context.lineWidth = 2;
    circle(start.x, start.y, 9 + pulse * 26);
    context.stroke();
    context.strokeStyle = "#FFFFFF";
    context.lineWidth = 3;
    circle(start.x, start.y, 8);
    context.stroke();
    context.globalCompositeOperation = "source-over";
  };

  const loop = (now: number) => {
    animationFrame = requestAnimationFrame(loop);
    if (lastFrame) clock += Math.min(now - lastFrame, 100) / 1000;
    lastFrame = now;
    draw();
  };

  /** Starts or stops the loop. Without a loop, draws one image if visible. */
  const refresh = () => {
    if (active && !still) {
      if (!animationFrame) animationFrame = requestAnimationFrame(loop);
      return;
    }
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    lastFrame = 0;
    if (active) draw();
  };

  const resize = () => {
    pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    const width = Math.round(canvas.clientWidth * pixelRatio);
    const height = Math.round(canvas.clientHeight * pixelRatio);
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    if (active) draw();
  };
  resize();

  return {
    setQuestion: (next) => {
      // The first question is already linked. Later ones play the search.
      if (question) questionStart = clock;
      question = next;
      refresh();
    },
    setActive: (next) => {
      active = next;
      refresh();
    },
    setStill: (next) => {
      still = next;
      refresh();
    },
    resize,
    destroy: () => cancelAnimationFrame(animationFrame),
  };
}
