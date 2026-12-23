import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/brand";
import { services } from "@/data/services";
import { articles } from "@/data/insights";

/** Set at build time, so every deploy tells Google the pages were refreshed. */
const lastBuilt = new Date();

const abs = (path: string) => `${siteUrl}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: lastBuilt,
      changeFrequency: "weekly",
      priority: 1,
      images: [abs("/assets/brand/og.png"), abs("/assets/images/studio-lights.jpg")],
    },
    {
      url: abs("/about"),
      lastModified: lastBuilt,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [abs("/assets/images/planning-board.jpg")],
    },
    {
      url: abs("/services"),
      lastModified: lastBuilt,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [abs("/assets/images/team-collaboration.jpg"), abs("/assets/images/production-camera.jpg")],
    },
    {
      url: abs("/insights"),
      lastModified: lastBuilt,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: abs("/contact"),
      lastModified: lastBuilt,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: abs(`/services/${service.slug}`),
    lastModified: lastBuilt,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [abs(service.photo)],
  }));

  const insightRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: abs(`/insights/${article.slug}`),
    lastModified: new Date(article.date),
    changeFrequency: "yearly",
    priority: 0.6,
    images: [abs(article.image)],
  }));

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes];
}
