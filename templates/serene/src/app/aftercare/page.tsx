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
        compact
        crumbs={[{ name: "Aftercare", path: "/aftercare" }]}
        title="We're with you after your visit, too."
        intro={available.aftercare ? "Choose your treatment for a guide that follows your recovery, stage by stage." : undefined}
      />
      {!available.aftercare || !visibleUrgentGuidance ? (
        <Unavailable message="Our online aftercare guides aren't available right now. Please follow the instructions your dentist gave you." />
      ) : (
        <>
          <DraftMarker reviews={contentReviews} />
          <Section tone="soft" className={pt.sectionTop}>
            <Container>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                <h2 className={pt.h2}>What treatment did you have?</h2>
                <p className="text-base text-charcoal-muted">
                  Don&apos;t see yours? Call{" "}
                  <a href={clinicContact.phoneHref} className={`whitespace-nowrap ${pt.link}`}>
                    {clinicContact.phoneDisplay}
                  </a>
                </p>
              </div>
              <ul className={`mt-6 ${pt.cardGrid}`}>
                {visibleGuides.map((g) => (
                  <li key={g.slug} className={`relative ${pt.card} ${pt.guideCard}`}>
                    <Illustration name={g.slug} className="w-20 shrink-0" />
                    <div className="min-w-0">
                      <h3 className={pt.h3}>
                        <Link href={`/aftercare/${g.slug}`} className="after:absolute after:inset-0 hover:underline">
                          {g.treatmentName}
                        </Link>
                      </h3>
                      <p className="mt-1 text-base leading-snug text-charcoal-muted">{g.cardText}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        </>
      )}
    </>
  );
}
