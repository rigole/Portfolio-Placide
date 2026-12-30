import type { Dictionary } from "./dictionary";

export const en: Dictionary = {
  meta: {
    title: "Placide Rigole Foleu, fullstack AI engineer",
    description: "Fullstack AI engineer. I build the whole product, from the screen you touch to the model behind it.",
  },
  header: {
    navLabel: "Main",
    work: "Work",
    ask: "Ask my AI",
    contact: "Contact",
    otherLanguage: { short: "FR", label: "Lire en français" },
  },
  hero: {
    title: ["Fullstack", "AI engineer"],
    intro: "I'm Placide. I build the whole product, from the screen you touch to the model behind it.",
    seeWork: "See my work",
    askAi: "Ask my AI",
    pause: "Pause the tour",
    play: "Play the tour",
  },
  sceneLabel: "Glowing particles in 3D that change shape as you scroll: an interface, an API, a database, a vector space and a neural network.",
  layers: {
    interface: {
      name: "Interface",
      text: "What people see and touch. It has to feel obvious, on a laptop and on a phone.",
      tools: "Angular, React, React Native",
      proof: "Used in AI Careers Advisor, Taskboard and Airbnb Lite",
    },
    api: {
      name: "API",
      text: "Where the rules live: who can sign in, what they can do, and what happens next.",
      tools: "FastAPI, Spring Boot, Node.js",
      proof: "Used in AI Careers Advisor, Smart Finance and Taskboard",
    },
    data: {
      name: "Data",
      text: "What the product remembers. If this layer is wrong, nothing above it can be right.",
      tools: "PostgreSQL, MySQL, MongoDB",
      proof: "Used in AI Careers Advisor, Smart Finance and Taskboard",
    },
    vectors: {
      name: "Vectors",
      text: "Search by meaning instead of by keyword. Similar ideas sit close together, so the right passage is easy to find. This cloud is DocuBot’s real memory.",
      tools: "Embeddings, pgvector, Chroma",
      proof: "Used in DocuBot and AI Careers Advisor",
    },
    model: {
      name: "Model",
      text: "It reads what the search found and writes the answer. My job is to give it the right facts and make it cite them.",
      tools: "Gemini, Llama, Claude",
      proof: "Used in DocuBot, AI Careers Advisor and Smart Finance",
    },
  },
};
