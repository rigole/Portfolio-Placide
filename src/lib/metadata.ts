import type { Metadata } from "next";
import { dictionaries } from "@/content/dictionary";
import { LANGUAGE_PATHS, type Language } from "@/content/languages";

/**
 * hreflang links need a full address. Vercel gives the production domain during
 * the build. To fix it by hand, replace this with "https://your-domain".
 */
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE_URL = productionDomain ? `https://${productionDomain}` : "http://localhost:3000";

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
  };
}
