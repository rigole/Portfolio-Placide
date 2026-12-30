import { en } from "./en";
import { fr } from "./fr";
import type { Language } from "./languages";
import type { Layer } from "./layers";

/** Everything the page says. A key missing in one language is a type error. */
export type Dictionary = {
  meta: { title: string; description: string };
  header: {
    navLabel: string;
    work: string;
    ask: string;
    contact: string;
    /** Link to the other language, written in that other language. */
    otherLanguage: { short: string; label: string };
  };
  hero: {
    title: [firstLine: string, secondLine: string];
    intro: string;
    seeWork: string;
    askAi: string;
    pause: string;
    play: string;
  };
  /** Describes the 3D scene to screen readers. */
  sceneLabel: string;
  layers: Record<Layer, { name: string; text: string; tools: string; proof: string }>;
};

export const dictionaries: Record<Language, Dictionary> = { en, fr };
