import type { ShapeName } from "@/components/particles/shapes";

type Layer = { shape: ShapeName; name: string; tools: string; href: string };

/**
 * All header and hero text.
 * Some links are temporary: the design's #work, #ask and #layer-1 to #layer-5
 * sections do not exist yet, so they point to the closest current section.
 */
export const header = {
  name: "Placide Rigole Foleu",
  navLabel: "Main",
  links: [
    { label: "Work", href: "#projects" },
    { label: "Ask my AI", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
};

const layers: Layer[] = [
  { shape: "interface", name: "Interface", tools: "Angular, React, React Native", href: "#skills" },
  { shape: "api", name: "API", tools: "FastAPI, Spring Boot, Node.js", href: "#skills" },
  { shape: "data", name: "Data", tools: "PostgreSQL, MySQL, MongoDB", href: "#skills" },
  { shape: "vectors", name: "Vectors", tools: "Embeddings, pgvector, Chroma", href: "#skills" },
  { shape: "model", name: "Model", tools: "Gemini, Llama, Claude", href: "#skills" },
];

export const hero = {
  title: ["Fullstack", "AI engineer"],
  intro:
    "I'm Placide. I build the whole product, from the screen you touch to the model behind it.",
  primaryAction: { label: "See my work", href: "#projects" },
  secondaryAction: { label: "Ask my AI", href: "#projects" },
  layers,
  pause: "Pause the tour",
  play: "Play the tour",
  sceneLabel:
    "Glowing particles in 3D that change shape: an interface, an API, a database, a vector space and a neural network.",
};
