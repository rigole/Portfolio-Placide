import type { Metadata } from "next";
import { dictionaries } from "@/content/dictionary";
import { LANGUAGE_PATHS, type Language } from "@/content/languages";
import { IS_PREVIEW, SITE_NAME, SITE_URL } from "./site";

const OPEN_GRAPH_LOCALES: Record<Language, string> = { en: "en_US", fr: "fr_FR" };

/** The sharing images come from the `opengraph-image.tsx` files next to the pages. */
export function createMetadata(language: Language): Metadata {
  const { title, description } = dictionaries[language].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: LANGUAGE_PATHS[language],
      languages: { ...LANGUAGE_PATHS, "x-default": LANGUAGE_PATHS.en },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: LANGUAGE_PATHS[language],
      locale: OPEN_GRAPH_LOCALES[language],
      alternateLocale: Object.values(OPEN_GRAPH_LOCALES).filter(
        (locale) => locale !== OPEN_GRAPH_LOCALES[language],
      ),
    },
    twitter: { card: "summary_large_image", title, description },
    robots: IS_PREVIEW ? { index: false, follow: false } : undefined,
  };
}
