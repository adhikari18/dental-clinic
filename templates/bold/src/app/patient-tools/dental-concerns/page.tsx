import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { articleLinks, available, clinicContact, isPreview, reviews, serviceLinks, visibleComparisons, visibleConcerns, visibleQuestions, visibleTreatments, visibleUrgentGuidance } from "@/content/patientTools";
import { ConcernNavigator, type NavigatorConcern } from "@/components/patient-tools/ConcernNavigator";
import { DraftMarker } from "@/components/patient-tools/ReviewNote";
import { Unavailable } from "@/components/patient-tools/Unavailable";
import { Container, PageHeader, Section } from "@/components/ui";
import { pt } from "@/components/patientToolsTheme";

const contentReviews = [reviews.urgent, reviews.questions, ...visibleConcerns.map((c) => c.review)];

export const metadata = createPageMetadata({
  title: `Dental Concern Navigator | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Tooth pain, sensitivity, bleeding gums or something else? Answer a few plain-language questions and prepare for your visit to ${clinicConfig.name}.`,
  path: "/patient-tools/dental-concerns",
  noIndex: !available.dentalConcerns || isPreview(...contentReviews),
});

/** Comparisons that involve a treatment related to this concern. */
function comparisonsFor(serviceSlugs: string[]) {
  const slugs = visibleTreatments.filter((t) => t.serviceSlug && serviceSlugs.includes(t.serviceSlug)).map((t) => t.slug);
  return visibleComparisons
    .filter((c) => c.treatments.filter((slug) => slugs.includes(slug)).length > 1)
    .map((c) => ({ href: `/patient-tools/compare-treatments/${c.slug}`, title: `Compare ${c.title.charAt(0).toLowerCase()}${c.title.slice(1)}` }));
}

export default function DentalConcernsPage() {
  const concerns: NavigatorConcern[] = visibleConcerns.map((c) => ({
    slug: c.slug,
    title: c.title,
    cardText: c.cardText,
    illustration: c.illustration,
    steps: c.steps,
    summary: c.summary,
    explanations: c.explanations,
    examine: c.examine,
    nextSteps: c.nextSteps,
    questionsToAsk: c.questionsToAsk,
    services: serviceLinks(c.relatedServiceSlugs),
    comparisons: comparisonsFor(c.relatedServiceSlugs),
    articles: articleLinks(c.relatedArticleSlugs),
    ...(c.review.status === "published" && c.review.reviewerName && c.review.lastReviewed ? { reviewedBy: `Reviewed by ${c.review.reviewerName}, ${c.review.lastReviewed}` } : {}),
  }));

  return (
    <>
      <div className="pt-no-print">
        <PageHeader
          crumbs={[
            { name: "Patient Tools", path: "/patient-tools" },
            { name: "Dental Concerns", path: "/patient-tools/dental-concerns" },
          ]}
          eyebrow="Dental concern navigator"
          title="Let's work out what to ask."
          intro={available.dentalConcerns ? "Tell us what you've noticed, in your own words. You'll get clear information and a summary to bring to your visit. It isn't a diagnosis." : undefined}
        />
      </div>
      {!available.dentalConcerns || !visibleUrgentGuidance ? (
        <Unavailable message="This tool isn't available right now. Call us and tell us what you've noticed, and we'll help from there." />
      ) : (
        <>
          <DraftMarker reviews={contentReviews} />
          <Section tone="soft" className={pt.section}>
            <Container>
              <div>
                <ConcernNavigator concerns={concerns} questions={visibleQuestions} urgent={visibleUrgentGuidance} contact={clinicContact} />
              </div>
            </Container>
          </Section>
        </>
      )}
    </>
  );
}
