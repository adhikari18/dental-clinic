import { serviceLinks, visibleGuides, visibleTreatments } from "@/content/patientTools";
import type { ComparedTreatment } from "./ComparisonTable";

/** What the browser needs for each treatment, with links to pages that exist. */
export const comparedTreatments: ComparedTreatment[] = visibleTreatments.map((t) => ({
  slug: t.slug,
  name: t.name,
  situation: t.situation,
  compareWith: t.compareWith,
  steps: t.steps,
  details: t.details,
  links: [
    ...(t.serviceSlug ? serviceLinks([t.serviceSlug]).map((l) => ({ href: l.href, title: "About this treatment" })) : []),
    ...visibleGuides.filter((g) => g.slug === t.aftercareSlug).map((g) => ({ href: `/aftercare/${g.slug}`, title: "Aftercare guide" })),
  ],
}));
