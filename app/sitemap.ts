import type { MetadataRoute } from "next";

const baseUrl = "https://hanyakl.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/library", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/radio", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/en", priority: 1, changeFrequency: "weekly" as const },
    { path: "/en/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/en/library", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/en/radio", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/en/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/en/terms", priority: 0.4, changeFrequency: "yearly" as const }
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
