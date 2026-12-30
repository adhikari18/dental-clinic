import { draftsVisible, isVisible, type Review } from "@/lib/patient-tools/review.mjs";
import { getRelatedBlogArticles } from "../blogPosts";
import { clinicConfig } from "../clinicConfig";
import { getRelatedServices } from "../services";
import {
  allComparisons,
  allConcerns,
  allGuides,
  allTreatments,
  navigatorQuestions,
  settings,
  toothExplorer,
  urgentGuidance,
} from "./load";
import type { ClinicContact, PageLink, ToolId, ToolLink } from "./types";

/**
 * What visitors may see. Production builds only ever get published content from here;
 * drafts are added while developing and in pull request previews. Server only: pass the
 * parts a client component needs as props.
 */
export const showDrafts = draftsVisible(process.env);
const visible = <T extends { review: Review }>(items: T[]) => items.filter((item) => isVisible(item.review, showDrafts));

const urgentReady = isVisible(urgentGuidance.review, showDrafts);

const concerns = urgentReady && isVisible(navigatorQuestions.review, showDrafts) ? visible(allConcerns) : [];
const treatments = visible(allTreatments).map((t) => ({
  ...t,
  details: Object.fromEntries(Object.entries(t.details).filter(([, cell]) => showDrafts || !cell.pending)) as typeof t.details,
}));
const guides = urgentReady ? visible(allGuides) : [];

export const available: Record<ToolId, boolean> = {
  dentalConcerns: settings.tools.dentalConcerns && concerns.length > 0,
  toothExplorer: settings.tools.toothExplorer && isVisible(toothExplorer.review, showDrafts),
  treatmentComparison: settings.tools.treatmentComparison && treatments.length > 1,
  aftercare: settings.tools.aftercare && guides.length > 0,
};

export const visibleConcerns = available.dentalConcerns ? concerns : [];
export const visibleQuestions = available.dentalConcerns ? navigatorQuestions.questions : [];
export const visibleTreatments = available.treatmentComparison ? treatments : [];
export const visibleComparisons = visible(allComparisons).filter((c) =>
  c.treatments.every((slug) => visibleTreatments.some((t) => t.slug === slug))
);
export const visibleGuides = available.aftercare ? guides : [];
export const visibleExplorer = available.toothExplorer ? toothExplorer : undefined;
export const visibleUrgentGuidance = urgentReady ? urgentGuidance : undefined;

/** True when any of this content is only showing because this build includes drafts. */
export const isPreview = (...reviews: (Review | undefined)[]) => reviews.some((r) => r && r.status !== "published");
export const reviews = { questions: navigatorQuestions.review, urgent: urgentGuidance.review, explorer: toothExplorer.review };

/**
 * Every address that has ever been set up, drafts included. An address keeps working when
 * its content isn't published: the page then says so and shows how to reach the clinic,
 * because aftercare addresses are printed on cards.
 */
export const allGuideSlugs = allGuides.map((g) => g.slug);
export const allComparisonSlugs = allComparisons.map((c) => c.slug);

export const TOOL_PATHS: Record<ToolId, string> = {
  dentalConcerns: "/patient-tools/dental-concerns",
  toothExplorer: "/patient-tools/tooth-explorer",
  treatmentComparison: "/patient-tools/compare-treatments",
  aftercare: "/aftercare",
};

const TOOL_CARDS: { tool: ToolId; title: string; text: string; cta: string }[] = [
  { tool: "dentalConcerns", title: "Something bothering you?", text: "Explore common dental concerns.", cta: "Find your concern" },
  { tool: "toothExplorer", title: "Explore your teeth", text: "Discover what's happening inside your mouth.", cta: "Open the explorer" },
  { tool: "treatmentComparison", title: "Compare treatments", text: "Understand your options before your visit.", cta: "Compare options" },
  { tool: "aftercare", title: "Recovering from treatment?", text: "Find your step-by-step aftercare guide.", cta: "Find your guide" },
];

export type ToolCard = (typeof TOOL_CARDS)[number] & { href: string };
export const toolCards: ToolCard[] = TOOL_CARDS.filter((c) => available[c.tool]).map((c) => ({ ...c, href: TOOL_PATHS[c.tool] }));

/** Links for the header and footer. Empty until something is published. */
export const patientNavLinks = [
  ...(toolCards.length ? [{ href: "/patient-tools", label: "Patient Tools" }] : []),
  ...(available.aftercare ? [{ href: "/aftercare", label: "Aftercare" }] : []),
];

export const serviceLinks = (slugs: string[]): PageLink[] =>
  getRelatedServices(slugs).map((s) => ({ href: `/services/${s.slug}`, title: s.shortTitle }));
export const articleLinks = (slugs: string[]): PageLink[] =>
  getRelatedBlogArticles(slugs).map((a) => ({ href: `/blog/${a.slug}`, title: a.title }));

/** Turns a phone number as shown into a link. Ten digits are read as a US number. */
export function phoneHref(display: string): string {
  const digits = display.replace(/[^\d+]/g, "");
  return `tel:${/^\d{10}$/.test(digits) ? `+1${digits}` : digits}`;
}

const afterHoursPhone = settings.afterHours.phone ?? clinicConfig.contact.emergencyPhoneDisplay;
export const clinicContact: ClinicContact = {
  name: clinicConfig.name,
  phoneDisplay: clinicConfig.contact.phoneDisplay,
  phoneHref: clinicConfig.contact.phoneHref,
  afterHoursDisplay: afterHoursPhone,
  afterHoursHref: phoneHref(afterHoursPhone),
  afterHoursNote: settings.afterHours.note ?? clinicConfig.contact.emergencyNote,
  hours: clinicConfig.hours.map((h) => ({ days: h.days, hours: h.hours })),
};

const guideLink = (slug: string): ToolLink[] =>
  visibleGuides
    .filter((g) => g.slug === slug)
    .map((g) => ({ tool: "aftercare", href: `/aftercare/${g.slug}`, title: g.title, text: "Step-by-step care for the days after treatment." }));
const comparisonLink = (c: (typeof visibleComparisons)[number]): ToolLink => ({
  tool: "treatmentComparison",
  href: `/patient-tools/compare-treatments/${c.slug}`,
  title: `Compare: ${c.title}`,
  text: "See how they differ, side by side.",
});
const explorerLink: ToolLink[] = available.toothExplorer
  ? [{ tool: "toothExplorer", href: TOOL_PATHS.toothExplorer, title: "Interactive tooth explorer", text: "Select a tooth to see what it does." }]
  : [];
const concernsLink: ToolLink[] = available.dentalConcerns
  ? [{ tool: "dentalConcerns", href: TOOL_PATHS.dentalConcerns, title: "Dental concern navigator", text: "Answer a few questions and prepare for your visit." }]
  : [];

/** Comparisons that include a treatment, for people still deciding on its page. */
export function comparisonLinksForService(serviceSlug: string): PageLink[] {
  const related = visibleTreatments.filter((t) => t.serviceSlug === serviceSlug).map((t) => t.slug);
  return visibleComparisons
    .filter((c) => c.treatments.some((slug) => related.includes(slug)))
    .map((c) => ({ href: `${TOOL_PATHS.treatmentComparison}/${c.slug}`, title: c.title }));
}

/** Other tools worth linking from a treatment page. */
export function toolLinksForService(serviceSlug: string): ToolLink[] {
  return [
    ...visibleGuides.filter((g) => g.serviceSlug === serviceSlug).flatMap((g) => guideLink(g.slug)),
    ...(visibleConcerns.some((c) => c.relatedServiceSlugs.includes(serviceSlug)) ? concernsLink : []),
    ...explorerLink,
  ];
}

/** Tools worth linking from an article. */
export function toolLinksForArticle(articleSlug: string): ToolLink[] {
  const explorerTopics = visibleExplorer ? [...Object.values(visibleExplorer.toothTypes), ...Object.values(visibleExplorer.regions)] : [];
  return [
    ...visibleComparisons.filter((c) => c.relatedArticleSlugs.includes(articleSlug)).map(comparisonLink),
    ...(visibleConcerns.some((c) => c.relatedArticleSlugs.includes(articleSlug)) ? concernsLink : []),
    ...(explorerTopics.some((t) => t.relatedArticleSlugs.includes(articleSlug)) ? explorerLink : []),
  ];
}

/** One link per tool, for general pages such as the FAQ and the booking confirmation. */
export const generalToolLinks: ToolLink[] = toolCards.map((c) => ({ tool: c.tool, href: c.href, title: c.title, text: c.text }));
