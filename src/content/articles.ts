import type { Language } from "./languages";

export const DEVTO_PROFILE = "https://dev.to/rigole";

export type FeaturedArticle = {
  url: `${typeof DEVTO_PROFILE}/${string}`;
  /** Titles stay in English, the language of the articles. */
  title: string;
  /** Publication day, as YYYY-MM-DD. */
  date: string;
  summary: Record<Language, string>;
};

/** The articles shown large, in this order. They are left out of the latest list. */
export const FEATURED_ARTICLES: readonly FeaturedArticle[] = [
  {
    url: "https://dev.to/rigole/i-built-a-multi-linear-regression-model-in-python-and-exposed-it-as-an-api-for-my-angular-app-962",
    title:
      "I Built a Multi Linear Regression Model in Python and Exposed it as an API for my Angular App",
    date: "2026-09-06",
    summary: {
      en: "A house price predictor, step by step: the model in Python, a REST API, and a live Angular app.",
      fr: "Un estimateur de prix immobiliers, étape par étape : le modèle en Python, une API REST et une app Angular.",
    },
  },
  {
    url: "https://dev.to/rigole/i-built-the-same-ai-chatbot-in-angular-and-react-heres-what-i-learned-37bi",
    title: "I Built the Same AI Chatbot in Angular AND React — Here's What I Learned",
    date: "2026-08-22",
    summary: {
      en: "One streaming chatbot, built twice on the Claude API, to compare how each framework handles AI.",
      fr: "Un même chatbot en streaming, construit deux fois avec l’API Claude, pour comparer les deux frameworks face à l’IA.",
    },
  },
  {
    url: "https://dev.to/rigole/what-is-a-confusion-matrix-explained-for-developers-37i5",
    title: "What is a Confusion Matrix? Explained for Developers",
    date: "2026-09-26",
    summary: {
      en: "Why a model with 97% accuracy can be useless, and the simple table that shows what it gets wrong.",
      fr: "Pourquoi un modèle précis à 97 % peut être inutile, et le tableau simple qui montre où il se trompe.",
    },
  },
];
