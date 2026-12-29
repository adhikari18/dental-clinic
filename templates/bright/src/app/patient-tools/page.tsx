import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { isPreview, reviews, toolCards, visibleComparisons, visibleConcerns, visibleGuides } from "@/content/patientTools";
import { DraftMarker } from "@/components/patient-tools/ReviewNote";
import { Unavailable } from "@/components/patient-tools/Unavailable";
import { PlainLinks } from "@/components/patient-tools/ToolLinks";
import { ToolShowcase } from "@/components/ToolShowcase";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Container, PageHeader, Section } from "@/components/ui";
import { pt } from "@/components/patientToolsTheme";

const preview = isPreview(...[...visibleConcerns, ...visibleGuides, ...visibleComparisons].map((x) => x.review));

export const metadata = createPageMetadata({
  title: `Patient Tools | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Explore dental concerns, learn about your teeth, compare treatments and find aftercare guides from ${clinicConfig.name} in ${clinicConfig.cityState}.`,
  path: "/patient-tools",
  noIndex: !toolCards.length || preview,
});

export default function PatientToolsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Patient Tools", path: "/patient-tools" }]}
        eyebrow="Patient tools"
        title="How can we help you today?"
        intro={toolCards.length ? "Simple tools for before, during and after your visit. No sign-up, and your answers stay with you." : undefined}
      />
      {preview && <DraftMarker reviews={[reviews.urgent, reviews.questions, reviews.explorer]} />}
      {!toolCards.length ? (
        <Unavailable message="We're still preparing these tools. In the meantime, we're happy to answer your questions." />
      ) : (
        <>
          <Section tone="soft" className={pt.section}>
            <Container>
              <h2 className="sr-only">Choose a tool</h2>
              <ToolShowcase tools={toolCards} />
            </Container>
          </Section>
          {visibleComparisons.length + visibleGuides.length > 0 && (
            <Section tone="white" className={pt.section}>
              <Container>
                <div className="grid gap-12 md:grid-cols-2">
                  {visibleComparisons.length > 0 && (
                    <div>
                      <h2 className={`mb-4 ${pt.h2}`}>Popular comparisons</h2>
                      <PlainLinks links={visibleComparisons.map((c) => ({ href: `/patient-tools/compare-treatments/${c.slug}`, title: c.title }))} />
                    </div>
                  )}
                  {visibleGuides.length > 0 && (
                    <div>
                      <h2 className={`mb-4 ${pt.h2}`}>Aftercare guides</h2>
                      <PlainLinks links={visibleGuides.map((g) => ({ href: `/aftercare/${g.slug}`, title: g.title }))} />
                    </div>
                  )}
                </div>
              </Container>
            </Section>
          )}
          <FinalCTASection uiLocation="patient_tools" />
        </>
      )}
    </>
  );
}
