import { Suspense } from "react";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { available, isPreview, visibleComparisons, visibleTreatments } from "@/content/patientTools";
import { comparedTreatments } from "@/components/patient-tools/comparedTreatments";
import { ComparisonTool } from "@/components/patient-tools/ComparisonTool";
import { DecisionCTA } from "@/components/patient-tools/DecisionCTA";
import { DraftMarker } from "@/components/patient-tools/ReviewNote";
import { Unavailable } from "@/components/patient-tools/Unavailable";
import { Container, PageHeader, Section } from "@/components/ui";
import { pt } from "@/components/patientToolsTheme";

const contentReviews = visibleTreatments.map((t) => t.review);

// The canonical address has no selection in it, so search engines index one page however
// many combinations people share. Popular comparisons have pages of their own.
export const metadata = createPageMetadata({
  title: `Compare Dental Treatments | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: "Compare dental treatments side by side: how each one works, visits, recovery, care, advantages, limitations and what to ask your dentist.",
  path: "/patient-tools/compare-treatments",
  noIndex: !available.treatmentComparison || isPreview(...contentReviews),
});

export default function CompareTreatmentsPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Patient Tools", path: "/patient-tools" },
          { name: "Compare Treatments", path: "/patient-tools/compare-treatments" },
        ]}
        eyebrow="Treatment comparison"
        title="Compare your options."
        intro={available.treatmentComparison ? "See how two or three treatments differ, so you know what to ask at your visit." : undefined}
      />
      {!available.treatmentComparison ? (
        <Unavailable message="The comparison tool isn't available right now. We're happy to explain your options in person or by phone." />
      ) : (
        <>
          <DraftMarker reviews={contentReviews} />
          <Section tone="soft" className={pt.section}>
            <Container>
              <Suspense fallback={<p className="text-lg text-charcoal-muted">Loading the comparison…</p>}>
                <ComparisonTool treatments={comparedTreatments} />
              </Suspense>
            </Container>
          </Section>
          {visibleComparisons.length > 0 && (
            <Section tone="white" className={`pt-no-print ${pt.section}`} labelledBy="popular-heading">
              <Container>
                <h2 id="popular-heading" className={pt.h2}>
                  Popular comparisons
                </h2>
                <ul className={`mt-8 ${pt.cardGrid}`}>
                  {visibleComparisons.map((c) => (
                    <li key={c.slug} className={`relative ${pt.card}`}>
                      <h3 className={pt.h3}>
                        <Link href={`/patient-tools/compare-treatments/${c.slug}`} className="after:absolute after:inset-0 hover:underline">
                          {c.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-base text-charcoal-muted">{c.cardText}</p>
                    </li>
                  ))}
                </ul>
              </Container>
            </Section>
          )}
          <DecisionCTA />
        </>
      )}
    </>
  );
}
