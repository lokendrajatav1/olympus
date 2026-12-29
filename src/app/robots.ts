import type { MetadataRoute } from "next";
import { GYM_INFO } from "@/lib/olympus-data";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${GYM_INFO.siteUrl}/sitemap.xml`,
    host: GYM_INFO.siteUrl,
  };
}
