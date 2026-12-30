/** The public address, without a final slash. To change the domain, edit only this line. */
export const SITE_URL = "https://portfolio-placide.vercel.app";

export const SITE_NAME = "Placide Rigole Foleu";

/** True on Vercel deployments that are not the production site, so search engines skip them. */
export const IS_PREVIEW =
  process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production";
