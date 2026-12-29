import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { available, clinicContact, isPreview, reviews, visibleGuides, visibleUrgentGuidance } from "@/content/patientTools";
import { Illustration } from "@/components/patient-tools/Illustration";
import { DraftMarker } from "@/components/patient-tools/ReviewNote";
import { Unavailable } from "@/components/patient-tools/Unavailable";
import { Container, PageHeader, Section } from "@/components/ui";
import { pt } from "@/components/patientToolsTheme";

const contentReviews = [reviews.urgent, ...visibleGuides.map((g) => g.review)];

export const metadata = createPageMetadata({
  title: `Aftercare Guides | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Step-by-step recovery guides for patients of ${clinicConfig.name}: what to expect, what to eat, what to avoid and when to call us.`,
  path: "/aftercare",
  noIndex: !available.aftercare || isPreview(...contentReviews),
});

export default function AftercarePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Aftercare", path: "/aftercare" }]}
        eyebrow="Aftercare"
        title="We're with you after your visit, too."
        intro={available.aftercare ? "Choose your treatment for a guide that follows your recovery, stage by stage." : undefined}
      />
      {!available.aftercare || !visibleUrgentGuidance ? (
        <Unavailable message="Our online aftercare guides aren't available right now. Please follow the instructions your dentist gave you." />
      ) : (
        <>
          <DraftMarker reviews={contentReviews} />
          <Section tone="soft" className={pt.section}>
            <Container>
              <h2 className={pt.h2}>What treatment did you have?</h2>
              <ul className={`mt-8 ${pt.cardGrid}`}>
                {visibleGuides.map((g) => (
                  <li key={g.slug} className={`relative ${pt.card}`}>
                    <Illustration name={g.slug} className="mb-4 w-28" />
                    <h3 className={pt.h3}>
                      <Link href={`/aftercare/${g.slug}`} className="after:absolute after:inset-0 hover:underline">
                        {g.treatmentName}
                      </Link>
                    </h3>
                    <p className="mt-2 text-base text-charcoal-muted">{g.cardText}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-base text-charcoal-muted">
                Don&apos;t see your treatment? Call us at{" "}
                <a href={clinicContact.phoneHref} className={pt.link}>
                  {clinicContact.phoneDisplay}
                </a>
                .
              </p>
            </Container>
          </Section>
        </>
      )}
    </>
  );
}
