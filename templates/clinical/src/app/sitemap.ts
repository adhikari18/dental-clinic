import type { MetadataRoute } from "next";
import { clinicConfig } from "@/content/clinicConfig";
import { allOfferedServices } from "@/content/services";
import { blogArticles } from "@/content/blogPosts";
import { specialOffers, testimonials, smileGalleryCases } from "@/content/clinicConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = clinicConfig.urls.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-10-20");

  // Core indexable public pages (Note: /thank-you is intentionally excluded as a noindex conversion utility page)
  const coreRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/new-patients", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/patient-forms", priority: 0.7, changeFrequency: "monthly" as const },
    {
      path: "/insurance-financing",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/faq", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/book-appointment",
      priority: 0.95,
      changeFrequency: "monthly" as const,
    },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/accessibility", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const optional = [
    ...(specialOffers.some((o) => o.isVerifiedActive) ? [{ path: "/special-offers", priority: 0.8, changeFrequency: "weekly" as const }] : []),
    ...(testimonials.some((t) => t.consentConfirmed) ? [{ path: "/reviews", priority: 0.8, changeFrequency: "weekly" as const }] : []),
    ...(smileGalleryCases.some((c) => c.patientConsentVerified) ? [{ path: "/smile-gallery", priority: 0.75, changeFrequency: "monthly" as const }] : []),
  ];

  const serviceEntries: MetadataRoute.Sitemap = allOfferedServices.map(
    (service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(service.lastClinicallyReviewed),
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const blogEntries: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...[...coreRoutes, ...optional].map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceEntries,
    ...blogEntries,
  ];
}

