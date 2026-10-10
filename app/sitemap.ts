import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://jpservice.in";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-07-25"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}

