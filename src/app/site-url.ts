const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://seanmichaelmurphy.com";

export const SITE_URL = configuredSiteUrl.replace(/\/$/, "");
