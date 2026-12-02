import type { MetadataRoute } from "next";
import { clinicConfig } from "@/content/clinicConfig";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = clinicConfig.urls.siteUrl.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/thank-you", "/_next/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}

