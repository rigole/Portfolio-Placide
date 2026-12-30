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
    articles: string;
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
  work: {
    title: string;
    viewCode: string;
    tryLive: string;
    inProgress: string;
    careersAdvisor: { text: string; note: string; imageAlt: string };
    docubot: { text: string; results: string; mapLabel: string; mapCaption: string };
    smartFinance: { text: string; imageAlt: string };
    fakeNoteChecker: { text: string; drawingLabel: string };
    taskboard: string;
    more: { title: string; reactShop: string; airbnbLite: string };
  };
  articles: {
    title: string;
    latest: string;
    /** Follows a number, as in "3 min read". */
    minutesToRead: string;
    all: string;
  };
  visitors: Record<"hiring" | "building", { title: string; text: string; action: string }>;
  contactTitle: string;
};

export const dictionaries: Record<Language, Dictionary> = { en, fr };
