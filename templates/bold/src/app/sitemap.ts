import type { MetadataRoute } from "next";
import { clinicConfig } from "@/content/clinicConfig";
import { allOfferedServices } from "@/content/services";
import { TOOL_PATHS, isPreview, toolCards, visibleComparisons, visibleGuides } from "@/content/patientTools";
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

  // Patient tools appear once a dentist has approved them. Shared combinations of treatments
  // (?treatments=…) are left out on purpose; only the curated comparisons have pages.
  const toolRoutes = toolCards.length
    ? [
        { path: "/patient-tools", priority: 0.8, changeFrequency: "monthly" as const },
        ...toolCards.map((c) => ({ path: TOOL_PATHS[c.tool], priority: 0.75, changeFrequency: "monthly" as const })),
      ]
    : [];
  const reviewedEntries: MetadataRoute.Sitemap = [
    ...visibleComparisons.map((c) => ({ path: `/patient-tools/compare-treatments/${c.slug}`, review: c.review })),
    ...visibleGuides.map((g) => ({ path: `/aftercare/${g.slug}`, review: g.review })),
  ]
    .filter(({ review }) => !isPreview(review))
    .map(({ path, review }) => ({ url: `${baseUrl}${path}`, lastModified: new Date(review.lastReviewed ?? lastModified), changeFrequency: "monthly", priority: 0.7 }));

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
    ...[...coreRoutes, ...optional, ...toolRoutes].map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceEntries,
    ...blogEntries,
    ...reviewedEntries,
  ];
}

