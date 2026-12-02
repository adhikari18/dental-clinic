import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, testimonials } from "@/content/clinicConfig";
import { CTAButton } from "@/components/CTAButton";
import { Container, Section, PageHeader } from "@/components/ui";

const verified = testimonials.filter((t) => t.consentConfirmed);

export const metadata = createPageMetadata({
  title: `Patient Reviews | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `What patients say about ${clinicConfig.name} in ${clinicConfig.cityState}.`,
  path: "/reviews",
  noIndex: verified.length === 0,
});

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
        eyebrow="Reviews"
        title="What patients say"
        intro={
          verified.length
            ? undefined
            : "We only publish reviews from real, consenting patients. Read our latest on Google."
        }
      />
      <Section tone="soft">
        <Container narrow>
          {verified.length === 0 ? (
            <CTAButton
              href={clinicConfig.urls.googleBusinessProfile}
              size="lg"
              uiLocation="reviews_google"
            >
              Read reviews on Google
            </CTAButton>
          ) : (
            <div className="space-y-16">
              {verified.map((t) => (
                <figure key={t.id}>
                  <blockquote className="font-heading text-2xl font-medium leading-snug text-primary sm:text-3xl">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-charcoal-muted">
                    {t.patientIdentifier} · {t.sourceLabel}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
