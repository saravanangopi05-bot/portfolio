import type { MetadataRoute } from "next";
import { getSiteUrl, THENI_SERVICE_AREAS } from "@/data/seoData";

const LAST_UPDATED = new Date("2026-12-31T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const areaRoutes: MetadataRoute.Sitemap = THENI_SERVICE_AREAS.map((area) => ({
    url: `${siteUrl}/areas/${area.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: area.slug === "seelayampatti" || area.slug === "theni-town" ? 0.9 : 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/areas`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...areaRoutes,
  ];
}
