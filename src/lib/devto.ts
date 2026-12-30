import "server-only";
import { DEVTO_PROFILE, FEATURED_ARTICLES } from "@/content/articles";

export type LatestArticle = {
  title: string;
  url: string;
  /** ISO date and time. */
  date: string;
  readingMinutes: number;
};

const API_URL = "https://dev.to/api/articles?username=rigole";
const REFRESH_SECONDS = 6 * 60 * 60;
/** Long, because dev.to can be slow. Visitors never wait for this request. */
const TIMEOUT_MS = 25_000;
const LATEST_COUNT = 3;
const MAX_TITLE_LENGTH = 200;

/** Returns the address in its normal form, or null if it is not one of my articles. */
function readArticleUrl(value: unknown): string | null {
  if (typeof value !== "string" || !URL.canParse(value)) return null;
  // Normalised first, so that "/rigole/../someone" cannot pass the check.
  const { href } = new URL(value);
  const prefix = `${DEVTO_PROFILE}/`;
  return href.startsWith(prefix) && href.length > prefix.length ? href : null;
}

/** Checks one item of the API answer. Returns null if anything is not as expected. */
function readArticle(item: unknown): LatestArticle | null {
  if (typeof item !== "object" || item === null) return null;
  const fields = item as Record<string, unknown>;

  const title = typeof fields.title === "string" ? fields.title.trim() : "";
  const url = readArticleUrl(fields.url);
  const date = typeof fields.published_timestamp === "string" ? fields.published_timestamp : "";
  const readingMinutes = fields.reading_time_minutes;

  if (!title || title.length > MAX_TITLE_LENGTH || !url) return null;
  if (Number.isNaN(Date.parse(date))) return null;
  if (typeof readingMinutes !== "number" || !Number.isInteger(readingMinutes)) return null;
  if (readingMinutes < 1 || readingMinutes > 999) return null;
  return { title, url, date, readingMinutes };
}

/**
 * The latest articles from dev.to, newest first, without the featured ones.
 * Never throws: on any problem it logs one line and returns an empty list.
 */
export async function getLatestArticles(): Promise<LatestArticle[]> {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/json" },
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);

    const items: unknown = await response.json();
    if (!Array.isArray(items)) throw new Error("the answer is not a list");

    const articles = items.map(readArticle).filter((article) => article !== null);
    if (!articles.length) throw new Error("no valid article in the answer");

    const featured = new Set<string>(FEATURED_ARTICLES.map(({ url }) => url));
    return articles
      .filter(({ url }) => !featured.has(url))
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .slice(0, LATEST_COUNT);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.error(`[dev.to] Latest articles are hidden: ${reason}`);
    return [];
  }
}
