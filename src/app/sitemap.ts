import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-url";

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
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/article" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/article" ? 0.8 : 0.7,
  }));
}
