import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // All search engines and AI assistants may read the public pages.
        userAgent: "*",
        allow: "/",
        // Form endpoints have nothing to index.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
