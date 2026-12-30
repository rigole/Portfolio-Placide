import type { MetadataRoute } from "next";
import { LANGUAGE_PATHS } from "@/content/languages";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: new URL(LANGUAGE_PATHS.en, SITE_URL).href,
    fr: new URL(LANGUAGE_PATHS.fr, SITE_URL).href,
  };
  return Object.values(languages).map((url) => ({
    url,
    alternates: { languages: { ...languages, "x-default": languages.en } },
  }));
}
