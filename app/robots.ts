import type { MetadataRoute } from "next";

const BASE_URL = "https://www.longlamarine.com";

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.SITE_INDEXABLE === "true";

  return {
    rules: indexable
      ? {
          userAgent: "*",
          allow: "/",
          disallow: ["/gestion", "/api/"],
        }
      : {
          userAgent: "*",
          disallow: "/",
        },
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
