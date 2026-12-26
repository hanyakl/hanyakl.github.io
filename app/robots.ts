import type { MetadataRoute } from "next";

const siteUrl = "https://hany-akl-platform.hany73akl.workers.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"]
    },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
