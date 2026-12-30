import type { ShapeName } from "@/components/particles/shapes";

/** The five layers of a product, in page order. Each one has its own shape. */
export const LAYERS = [
  "interface",
  "api",
  "data",
  "vectors",
  "model",
] as const satisfies readonly ShapeName[];

export type Layer = (typeof LAYERS)[number];

/** Section ids are the same in every language, so links survive a language change. */
export const layerId = (index: number) => `layer-${index + 1}`;
