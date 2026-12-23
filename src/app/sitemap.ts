import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://abiorh.com",
      lastModified: new Date("2026-12-23"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://abiorh.com/resume",
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
