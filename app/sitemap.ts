import type { MetadataRoute } from "next";

import { identity } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "work", "research", "about"].map((path) => ({
    url: `${identity.url}/${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
