import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Previews are not blocked here: a search engine must open a page to see its noindex tag. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
