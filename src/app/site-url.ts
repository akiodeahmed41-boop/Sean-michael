const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://seanmurphy.si";

export const SITE_URL = configuredSiteUrl.replace(/\/$/, "");
