import type { MetadataRoute } from "next";

import { identity } from "@/data/content";
import { getPublishedSoftware } from "@/lib/content";

const staticRoutes = [
  "",
  "work",
  "research",
  "journalism",
  "personal-brief",
  "about",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const baseEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: path ? `${identity.url}/${path}` : `${identity.url}/`,
    lastModified: now,
    changeFrequency:
      path === "journalism" || path === "personal-brief" ? "weekly" : "monthly",
    priority: path ? 0.8 : 1,
  }));

  const softwareEntries: MetadataRoute.Sitemap = getPublishedSoftware().map(
    (project) => ({
      url: `${identity.url}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  return [...baseEntries, ...softwareEntries];
}
