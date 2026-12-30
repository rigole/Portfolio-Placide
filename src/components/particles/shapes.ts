import { DOCUBOT_VECTORS, DOCUBOT_VECTOR_COUNT } from "./docubot-vectors";

export type ShapeName =
  | "interface"
  | "api"
  | "data"
  | "vectors"
  | "model"
  | "hello"
  | "bonjour";

/** Shapes that are a written word. They need their font to be loaded first. */
export const WORDS: Partial<Record<ShapeName, string>> = { hello: "Hello", bonjour: "Bonjour" };

type Point = [number, number, number];
/** A part of a shape: its share of the particles, and a function that places one. */
type Part = [weight: number, place: () => Point];

/** Repeatable random numbers, so a shape looks the same on every visit. */
function createRandom() {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  return {
    random,
    /** Roughly bell-shaped, between -1 and 1. */
    spread: () => (random() + random() + random() - 1.5) / 1.5,
    /** On the surface of a sphere. */
    ball: (c: Point, r: number): Point => {
      const u = random() * 2 - 1;
      const a = random() * 6.2832;
      const s = Math.sqrt(1 - u * u);
      return [c[0] + r * s * Math.cos(a), c[1] + r * u, c[2] + r * s * Math.sin(a)];
    },
    /** On the line between two points. */
    segment: (a: Point, b: Point): Point => {
      const k = random();
      return [
        a[0] + (b[0] - a[0]) * k,
        a[1] + (b[1] - a[1]) * k,
        a[2] + (b[2] - a[2]) * k,
      ];
    },
    /** On the outline of a rectangle (x, y is its top left corner). */
    outline: (x: number, y: number, w: number, h: number, z: number): Point => {
      const p = random() * 2 * (w + h);
      if (p < w) return [x + p, y, z];
      if (p < w + h) return [x + w, y - (p - w), z];
      if (p < 2 * w + h) return [x + p - w - h, y - h, z];
      return [x, y - (p - 2 * w - h), z];
    },
    /** Inside a rectangle, snapped to a small grid. */
    fill: (x: number, y: number, w: number, h: number, z: number): Point => {
      const g = 0.034;
      return [
        x + Math.round((random() * w) / g) * g,
        y - Math.round((random() * h) / g) * g,
        z,
      ];
    },
  };
}

type Random = ReturnType<typeof createRandom>;

/** A browser window with a chart, and a phone in front of it. */
function interfaceParts({ ball, segment, outline, fill }: Random): Part[] {
  const parts: Part[] = [
    [8, () => outline(-1.5, 0.95, 2.7, 1.85, 0)],
    [4, () => outline(-1.5, 0.95, 2.7, 1.85, -0.16)],
    [2.5, () => segment([-1.5, 0.74, 0], [1.2, 0.74, 0])],
  ];
  [-1.4, -1.3, -1.2].forEach((x) => parts.push([0.5, () => ball([x, 0.845, 0], 0.028)]));
  [0.6, 0.4, 0.2, 0, -0.2].forEach((y, i) =>
    parts.push([1.1, () => fill(-1.38, y, i % 2 ? 0.32 : 0.44, 0.07, 0.02)]),
  );
  parts.push([5, () => fill(-0.76, 0.6, 1.8, 0.42, 0.05)]);
  [0.25, 0.5, 0.38, 0.66, 0.52, 0.78].forEach((h, i) =>
    parts.push([h * 4.5, () => fill(-0.74 + i * 0.2, -0.78 + h * 0.9, 0.12, h * 0.9, 0.05)]),
  );
  parts.push(
    [4, () => outline(0.86, 0.3, 0.6, 1.16, 0.42)],
    [2, () => outline(0.86, 0.3, 0.6, 1.16, 0.35)],
    [2.2, () => fill(0.94, 0.2, 0.44, 0.32, 0.44)],
  );
  [-0.2, -0.34, -0.48].forEach((y) => parts.push([0.9, () => fill(0.94, y, 0.44, 0.07, 0.44)]));
  parts.push([1, () => fill(0.94, -0.66, 0.44, 0.1, 0.46)]);
  return parts;
}

/** A central hub linked to 14 satellites. */
function apiParts({ ball, segment }: Random): Part[] {
  const parts: Part[] = [
    [16, () => ball([0, 0, 0], 0.36)],
    [5, () => ball([0, 0, 0], 0.22)],
  ];
  const satellites: Point[] = [];
  for (let i = 0; i < 14; i++) {
    const u = 1 - (2 * (i + 0.5)) / 14;
    const a = i * 2.39996;
    const s = Math.sqrt(1 - u * u);
    satellites.push([1.3 * s * Math.cos(a), 1.12 * u, 1.3 * s * Math.sin(a)]);
  }
  satellites.forEach((p, i) => {
    const next = satellites[(i + 5) % 14];
    parts.push(
      [2.2, () => ball(p, 0.085)],
      [2.6, () => segment([p[0] * 0.28, p[1] * 0.28, p[2] * 0.28], p)],
      [
        2.4,
        () => {
          const m = segment(p, next);
          const r = 1.27 / (Math.hypot(m[0], m[1], m[2]) || 1);
          return [m[0] * r, m[1] * r * 0.9, m[2] * r];
        },
      ],
    );
  });
  return parts;
}

/** A database: three stacked cylinders. */
function dataParts({ random }: Random): Part[] {
  const parts: Part[] = [];
  const ring = (r: number, y: number) => (): Point => {
    const a = random() * 6.2832;
    return [r * Math.cos(a), y, r * Math.sin(a)];
  };
  [0.72, 0, -0.72].forEach((y) => {
    parts.push(
      [4, ring(1.02, y + 0.26)],
      [4, ring(1.02, y - 0.26)],
      [1.5, ring(0.68, y + 0.26)],
      [1, ring(0.34, y + 0.26)],
      [
        7,
        () => {
          const a = (Math.floor(random() * 60) / 60) * 6.2832;
          return [1.02 * Math.cos(a), y - 0.2 + Math.floor(random() * 7) * 0.066, 1.02 * Math.sin(a)];
        },
      ],
      [
        2.4,
        () => {
          const a = (Math.floor(random() * 24) / 24) * 6.2832;
          const r = 0.34 + random() * 0.68;
          return [r * Math.cos(a), y + 0.26, r * Math.sin(a)];
        },
      ],
    );
  });
  return parts;
}

/** DocuBot's real passages, each linked to two of its nearest neighbours. */
function vectorsParts({ random, spread, segment }: Random): Part[] {
  const points: Point[] = [];
  for (let i = 0; i < DOCUBOT_VECTOR_COUNT; i++) {
    points.push([
      (DOCUBOT_VECTORS[i * 4] / 99) * 1.42,
      (DOCUBOT_VECTORS[i * 4 + 1] / 99) * 1.25,
      (DOCUBOT_VECTORS[i * 4 + 2] / 99) * 1.3,
    ]);
  }

  const links: [Point, Point][] = [];
  points.forEach((a, i) => {
    // The five nearest points, closest first.
    const nearest: { distance: number; point: Point }[] = [];
    points.forEach((b, j) => {
      if (j === i) return;
      const distance = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      let place = nearest.length;
      while (place > 0 && nearest[place - 1].distance > distance) place--;
      if (place > 4) return;
      nearest.splice(place, 0, { distance, point: b });
      if (nearest.length > 5) nearest.pop();
    });
    links.push([a, nearest[1].point], [a, nearest[4].point]);
  });

  return [
    [
      0.7,
      () => {
        const [a, b] = links[Math.floor(random() * links.length)];
        return segment(a, b);
      },
    ],
    [
      1,
      () => {
        const p = points[Math.floor(random() * points.length)];
        const s = random() < 0.55 ? 0.018 : 0.11;
        return [p[0] + spread() * s, p[1] + spread() * s, p[2] + spread() * s];
      },
    ],
  ];
}

/** A small neural network: five layers of nodes and their connections. */
function modelParts({ ball, segment }: Random): Part[] {
  const parts: Part[] = [];
  const layers = [[4, 1], [5, 2], [5, 2], [3, 1], [1, 1]].map(([rows, columns], i) => {
    const nodes: Point[] = [];
    for (let a = 0; a < rows; a++) {
      for (let b = 0; b < columns; b++) {
        nodes.push([-1.4 + i * 0.7, (a - (rows - 1) / 2) * 0.56, (b - (columns - 1) / 2) * 0.9]);
      }
    }
    return nodes;
  });
  layers.forEach((nodes) => nodes.forEach((p) => parts.push([4.4, () => ball(p, 0.1)])));
  for (let i = 0; i < layers.length - 1; i++) {
    layers[i].forEach((p, a) =>
      layers[i + 1].forEach((q, b) => {
        // The first two gaps are dense, so only every other connection is drawn.
        if (i > 1 || (a + b) % 2 === 0) parts.push([1.7, () => segment(p, q)]);
      }),
    );
  }
  return parts;
}

/** A word: drawn on a hidden 2D canvas, then sampled, with extra weight on edges. */
function wordParts({ random, ball }: Random, text: string, fontFamily: string): Part[] {
  const fallback: Part[] = [[1, () => ball([0, 0, 0], 1)]];
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 260;
  const ctx = canvas.getContext("2d");
  if (!ctx) return fallback;

  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 200px ${fontFamily}`;
  const fit = Math.min(1, 860 / ctx.measureText(text).width);
  ctx.font = `700 ${Math.round(200 * fit)}px ${fontFamily}`;
  ctx.fillText(text, 450, 130);

  const pixels = ctx.getImageData(0, 0, 900, 260).data;
  const isInk = (x: number, y: number) => pixels[(y * 900 + x) * 4 + 3] > 128;
  const ink: [number, number][] = [];
  for (let y = 2; y < 258; y += 2) {
    for (let x = 2; x < 898; x += 2) {
      if (!isInk(x, y)) continue;
      ink.push([x, y]);
      const isEdge = !isInk(x - 2, y) || !isInk(x + 2, y) || !isInk(x, y - 2) || !isInk(x, y + 2);
      if (isEdge) ink.push([x, y], [x, y], [x, y]);
    }
  }
  if (!ink.length) return fallback;

  return [
    [
      1,
      () => {
        const [x, y] = ink[Math.floor(random() * ink.length)];
        return [(x - 450) / 255, (130 - y) / 255, random() < 0.5 ? 0.07 : -0.07];
      },
    ],
  ];
}

/** Shares the particles between the parts, places them, then shuffles them. */
function scatter(parts: Part[], count: number, random: () => number): Float32Array {
  const total = parts.reduce((sum, [weight]) => sum + weight, 0);
  const out = new Float32Array(count * 3);
  let n = 0;
  parts.forEach(([weight, place], j) => {
    const share = j === parts.length - 1 ? count - n : Math.round((count * weight) / total);
    for (let i = 0; i < share && n < count; i++, n++) out.set(place(), n * 3);
  });
  // Without the shuffle, particles would move in visible blocks during a change.
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    for (let k = 0; k < 3; k++) {
      const swap = out[i * 3 + k];
      out[i * 3 + k] = out[j * 3 + k];
      out[j * 3 + k] = swap;
    }
  }
  return out;
}

/**
 * Returns `count` positions (x, y, z) for one shape.
 * `fontFamily` only matters for the words, and that font must already be loaded.
 */
export function buildShape(
  name: ShapeName,
  count: number,
  fontFamily: string,
): Float32Array {
  const random = createRandom();
  const parts = (): Part[] => {
    switch (name) {
      case "interface":
        return interfaceParts(random);
      case "api":
        return apiParts(random);
      case "data":
        return dataParts(random);
      case "vectors":
        return vectorsParts(random);
      case "model":
        return modelParts(random);
      case "hello":
        return wordParts(random, WORDS.hello!, fontFamily);
      case "bonjour":
        return wordParts(random, WORDS.bonjour!, fontFamily);
    }
  };
  return scatter(parts(), count, random.random);
}
