import type { MetadataRoute } from "next";

const routes = [
  "",
  "/story",
  "/perspectives",
  "/article",
  "/personal",
  "/giving",
  "/connect",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/article" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/article" ? 0.8 : 0.7,
  }));
}
