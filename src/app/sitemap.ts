import type { MetadataRoute } from "next";
import { GYM_INFO } from "@/lib/olympus-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: GYM_INFO.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
