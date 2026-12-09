import type { MetadataRoute } from "next";

import { identity } from "@/data/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${identity.url}/sitemap.xml`,
  };
}
