import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, smileGalleryCases } from "@/content/clinicConfig";
import { CTAButton } from "@/components/CTAButton";
import { Container, Section, PageHeader } from "@/components/ui";

const cases = smileGalleryCases.filter((c) => c.patientConsentVerified);

export const metadata = createPageMetadata({
  title: `Smile Gallery | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Real patient smile transformations at ${clinicConfig.name} in ${clinicConfig.cityState}.`,
  path: "/smile-gallery",
  noIndex: cases.length === 0,
});

export default function SmileGalleryPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Smile Gallery", path: "/smile-gallery" }]}
        eyebrow="Smile gallery"
        title="Real results"
        intro={
          cases.length
            ? "Shared with patient consent. Individual results vary."
            : "We only show before-and-after photos with written patient consent. Our gallery is coming soon."
        }
      />
      <Section tone="soft">
        <Container>
          {cases.length === 0 ? (
            <CTAButton href="/book-appointment" size="lg" uiLocation="gallery_empty">
              Book a Cosmetic Consultation
            </CTAButton>
          ) : (
            <ul className="grid gap-12 md:grid-cols-2">
              {cases.map((c) => (
                <li key={c.id}>
                  <h2 className="font-heading text-2xl font-semibold">{c.title}</h2>
                  <p className="mt-3 text-charcoal-muted">{c.solution}</p>
                  <p className="mt-2 text-sm text-charcoal-muted">{c.duration}</p>
                  <div className="mt-3 flex gap-4">
                    {c.proceduresSlug.map((s) => (
                      <Link key={s} href={`/services/${s}`} className="text-sm font-medium text-primary underline underline-offset-4">
                        {s.replace(/-/g, " ")}
                      </Link>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </>
  );
}
