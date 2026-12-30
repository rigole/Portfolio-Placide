import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shaders";
import { buildShape, type ShapeName } from "./shapes";

/** Where the shape sits. x and y go from -1 to 1, with 0 in the centre. */
export type SceneView = {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  /** How much the shape turns: 1 is normal, 0 always faces the visitor. */
  turn: number;
  /** Below this width / height ratio, the shape shrinks to stay inside the width. */
  fitRatio?: number;
};

type EngineOptions = {
  particleCount: number;
  /** CSS font family for the word shapes. */
  wordFont: string;
  /** Called if the browser takes the WebGL context away. */
  onContextLost: () => void;
};

export type ParticleEngine = {
  canvas: HTMLCanvasElement;
  setShape: (shape: ShapeName) => void;
  setView: (view: SceneView) => void;
  /** Pointer position, from -1 to 1 on each axis. The shape turns slightly towards it. */
  setPointer: (x: number, y: number) => void;
  /** Draw only while active. Time stops in between, so nothing jumps on return. */
  setActive: (active: boolean) => void;
  /** Still mode: one frame on demand, no movement at all. */
  setStill: (still: boolean) => void;
  resize: () => void;
  destroy: () => void;
};

const STAR_COUNT = 800;
const MORPH_MS = 1250;
const MAX_PIXEL_RATIO = 2;
const FRAME_MS = 1000 / 60;
/** The animation starts at a moment where the shapes show a good angle. */
const START_MS = 6000;

const UNIFORMS = ["t", "m", "asp", "px", "sc", "al", "ha", "hp", "rot", "off", "g"] as const;
type Uniform = (typeof UNIFORMS)[number];

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  const sources = [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const;
  for (const [type, source] of sources) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    // Only marks it: the shader is freed together with the program.
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Adds a canvas to `container` and draws the particles in it.
 * Returns null, leaving the container empty, when WebGL is not available.
 *
 * The engine makes its own canvas because destroy() releases the WebGL context,
 * and a canvas can never get a working context again after that.
 */
export function createParticleEngine(
  container: HTMLElement,
  { particleCount, wordFont, onContextLost }: EngineOptions,
): ParticleEngine | null {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return null;

  const releaseContext = () => gl.getExtension("WEBGL_lose_context")?.loseContext();
  const program = createProgram(gl);
  if (!program) {
    releaseContext();
    return null;
  }
  gl.useProgram(program);

  const uniforms = Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<Uniform, WebGLUniformLocation | null>;
  const fromAttribute = gl.getAttribLocation(program, "a");
  const toAttribute = gl.getAttribLocation(program, "b");
  const seedAttribute = gl.getAttribLocation(program, "s");

  const total = particleCount + STAR_COUNT;

  const stars = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i++) {
    stars[i * 3] = (Math.random() - 0.5) * 12;
    stars[i * 3 + 1] = (Math.random() - 0.5) * 6;
    stars[i * 3 + 2] = -1 - Math.random() * 3;
  }

  // Four random numbers per particle. A second value of 2 tells the shader "star".
  const seeds = new Float32Array(total * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  for (let i = particleCount; i < total; i++) seeds[i * 4 + 1] = 2;
  const seedBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(seedAttribute);
  gl.vertexAttribPointer(seedAttribute, 4, gl.FLOAT, false, 0, 0);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  // The page background (#070A1E), so the canvas has no visible edge.
  gl.clearColor(7 / 255, 10 / 255, 30 / 255, 1);

  type Cloud = { positions: Float32Array; buffer: WebGLBuffer };
  const clouds = new Map<ShapeName, Cloud>();
  const getCloud = (shape: ShapeName): Cloud => {
    const existing = clouds.get(shape);
    if (existing) return existing;
    const positions = new Float32Array(total * 3);
    positions.set(buildShape(shape, particleCount, wordFont));
    positions.set(stars, particleCount * 3);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    const cloud = { positions, buffer };
    clouds.set(shape, cloud);
    return cloud;
  };

  /** Where the particles were when a change was interrupted by a new one. */
  const interrupted: Cloud = {
    positions: new Float32Array(total * 3),
    buffer: gl.createBuffer(),
  };
  /** Freezes the particles mid-change. Same formula as the vertex shader. */
  const captureInterrupted = (a: Float32Array, b: Float32Array, morph: number) => {
    const out = interrupted.positions;
    for (let i = 0; i < total; i++) {
      let k = Math.min(1, Math.max(0, morph * 1.7 - seeds[i * 4] * 0.7));
      k = k * k * (3 - 2 * k);
      const burst = i < particleCount ? Math.sin(k * Math.PI) * 1.5 : 0;
      for (let axis = 0; axis < 3; axis++) {
        const n = i * 3 + axis;
        out[n] = a[n] + (b[n] - a[n]) * k + burst * (seeds[i * 4 + 1 + axis] - 0.5);
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, interrupted.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, out, gl.DYNAMIC_DRAW);
    return interrupted;
  };

  let from: Cloud | null = null;
  let to: ShapeName | null = null;
  let wanted: ShapeName | null = null;
  let view: SceneView | null = null;
  let targetView: SceneView | null = null;
  const pointer = [0, 0];
  const look = [0, 0];
  let clock = START_MS;
  let morphStart = -Infinity;
  let lastFrame = 0;
  let animationFrame = 0;
  let active = false;
  let still = false;
  let pixelRatio = 1;

  const bindClouds = (a: Cloud, b: Cloud) => {
    const pairs = [
      [fromAttribute, a],
      [toAttribute, b],
    ] as const;
    for (const [attribute, { buffer }] of pairs) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(attribute);
      gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 0, 0);
    }
  };

  const draw = (elapsed: number) => {
    if (!wanted || !targetView || !canvas.width || !canvas.height) return;

    if (!from || !to || still) {
      // First shape, or still mode: show it directly, without a transition.
      if (to !== wanted) {
        to = wanted;
        from = getCloud(to);
        bindClouds(from, from);
      }
      morphStart = -Infinity;
    }
    let morph = Math.min(1, (clock - morphStart) / MORPH_MS);
    if (wanted !== to) {
      // Mid-change, leave from where the particles are now, straight to the new shape.
      const current = getCloud(to);
      from = from && morph < 1 ? captureInterrupted(from.positions, current.positions, morph) : current;
      to = wanted;
      morphStart = clock;
      morph = 0;
      bindClouds(from, getCloud(to));
    }

    const ratio = canvas.width / canvas.height;
    const fit = targetView.fitRatio ? Math.min(1, ratio / targetView.fitRatio) : 1;
    const targetScale = targetView.scale * fit;
    if (!view || still) {
      view = { ...targetView, scale: targetScale };
    } else {
      // Same speed on 60 Hz and 120 Hz screens.
      const ease = 1 - Math.pow(1 - 0.07, elapsed / FRAME_MS);
      view.x += (targetView.x - view.x) * ease;
      view.y += (targetView.y - view.y) * ease;
      view.scale += (targetScale - view.scale) * ease;
      view.opacity += (targetView.opacity - view.opacity) * ease;
      view.turn += (targetView.turn - view.turn) * ease;
    }
    const lookEase = 1 - Math.pow(1 - 0.05, elapsed / FRAME_MS);
    for (let k = 0; k < 2; k++) look[k] = still ? 0 : look[k] + (pointer[k] - look[k]) * lookEase;

    const t = (still ? START_MS : clock) / 1000;
    const heightFactor = Math.min(1, canvas.height / pixelRatio / 700);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uniforms.t, t);
    gl.uniform1f(uniforms.m, morph);
    gl.uniform1f(uniforms.asp, ratio);
    gl.uniform1f(uniforms.al, view.opacity);
    gl.uniform1f(uniforms.sc, view.scale);
    gl.uniform2f(uniforms.off, view.x, view.y);
    gl.uniform1f(uniforms.ha, 0);
    gl.uniform3f(uniforms.hp, 0, 0, 0);
    gl.uniform2f(
      uniforms.rot,
      (Math.sin(t * 0.32) * 0.62 + look[0] * 0.35) * view.turn,
      (0.2 + Math.sin(t * 0.23) * 0.1 + look[1] * 0.2) * view.turn,
    );

    // Pass 1: a large faint glow around each particle.
    gl.uniform1f(uniforms.px, 15 * pixelRatio * heightFactor);
    gl.uniform1f(uniforms.g, 1);
    gl.drawArrays(gl.POINTS, 0, particleCount);
    // Pass 2: the crisp particles, and the stars behind them.
    gl.uniform1f(uniforms.px, 2.7 * pixelRatio * Math.max(0.8, heightFactor));
    gl.uniform1f(uniforms.g, 0);
    gl.drawArrays(gl.POINTS, 0, total);
    canvas.style.visibility = "visible";
  };

  const loop = (now: number) => {
    animationFrame = requestAnimationFrame(loop);
    const elapsed = lastFrame ? Math.min(now - lastFrame, 100) : FRAME_MS;
    lastFrame = now;
    clock += elapsed;
    draw(elapsed);
  };

  const stopLoop = () => {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    lastFrame = 0;
  };

  /** Starts or stops the loop. Without a loop, draws one frame if visible. */
  const refresh = () => {
    if (active && !still) {
      if (!animationFrame) animationFrame = requestAnimationFrame(loop);
      return;
    }
    stopLoop();
    if (active) draw(0);
  };

  const resize = () => {
    pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    const width = Math.round(container.clientWidth * pixelRatio);
    const height = Math.round(container.clientHeight * pixelRatio);
    if (!width || !height || (canvas.width === width && canvas.height === height)) return;
    canvas.width = width;
    canvas.height = height;
    // Resizing clears the canvas, so redraw now instead of on the next frame.
    if (active) draw(0);
  };

  const handleContextLost = () => {
    stopLoop();
    onContextLost();
  };
  canvas.addEventListener("webglcontextlost", handleContextLost);

  // Hidden until the first frame: an empty canvas is black, not the page colour.
  canvas.style.cssText = "display:block;width:100%;height:100%;visibility:hidden";
  container.appendChild(canvas);
  resize();

  return {
    canvas,
    setShape: (shape) => {
      wanted = shape;
      refresh();
    },
    setView: (next) => {
      targetView = next;
      refresh();
    },
    setPointer: (x, y) => {
      pointer[0] = x;
      pointer[1] = y;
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
    destroy: () => {
      stopLoop();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      clouds.forEach(({ buffer }) => gl.deleteBuffer(buffer));
      clouds.clear();
      gl.deleteBuffer(interrupted.buffer);
      gl.deleteBuffer(seedBuffer);
      gl.deleteProgram(program);
      releaseContext();
      canvas.remove();
    },
  };
}
