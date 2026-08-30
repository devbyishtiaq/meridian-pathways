import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The application form follows counselling — it shouldn't be a landing page.
      disallow: ["/application", "/api/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
