import type { Dictionary } from "./dictionary";

export const en: Dictionary = {
  meta: {
    title: "Placide Rigole Foleu, fullstack AI engineer",
    description: "Fullstack AI engineer. I build the whole product, from the screen you touch to the model behind it.",
  },
  header: {
    navLabel: "Main",
    work: "Work",
    articles: "Articles",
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
  sceneLabel: "Glowing particles in 3D that change shape as you scroll: an interface, an API, a database, a vector space, a neural network and a greeting.",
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
      tools: "Gemini, Llama",
      proof: "Used in DocuBot, AI Careers Advisor and Smart Finance",
    },
  },
  work: {
    title: "AI products, built end to end",
    viewCode: "View code",
    tryLive: "Try it live",
    inProgress: "In progress",
    careersAdvisor: {
      text: "Tell it your job and your skills. It suggests the AI careers that fit you, and the courses that get you there.",
      note: "In private testing",
      imageAlt: "AI Careers Advisor: a chat asks about your background while your profile fills in on the right.",
    },
    docubot: {
      text: "Answers Angular and Spring questions from the official docs, and cites its sources. Pick a question and watch it search.",
      results: "Closest passages it finds",
      mapLabel: "Rotating 3D map of the 401 passages DocuBot searches, with the closest ones linked to the chosen question.",
      mapCaption: "DocuBot's real memory: 401 passages placed by meaning.",
    },
    smartFinance: {
      text: "Tracks spending against budgets, and a language model turns the numbers into advice.",
      imageAlt: "Smart Finance dashboard with balance, income, expenses and recent transactions.",
    },
    fakeNoteChecker: {
      text: "Point your phone at an FCFA banknote to check it. The app is built, and I'm training its vision model next.",
      drawingLabel: "A camera frame scanning a banknote.",
    },
    taskboard: "Drag-and-drop boards for teams, with accounts and its own back end.",
    more: {
      title: "More on GitHub",
      reactShop: "An online store with a cart and checkout, in React and Firebase.",
      airbnbLite: "A booking app for phones, in React Native. In progress.",
    },
  },
  articles: {
    title: "What I learn, I write down",
    latest: "Latest articles",
    minutesToRead: "min read",
    all: "All my articles on dev.to",
  },
  visitors: {
    hiring: {
      title: "You're hiring",
      text: "For a fullstack or AI role, on site or remote. I work in French and English.",
      action: "Tell me about the role",
    },
    building: {
      title: "You have a product to build",
      text: "A web or phone app, or an AI feature inside one you already have.",
      action: "Tell me about the project",
    },
  },
  contactTitle: "Let's build something together",
};
