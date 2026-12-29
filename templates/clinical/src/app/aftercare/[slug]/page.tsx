import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { allGuideSlugs, clinicContact, isPreview, reviews, serviceLinks, visibleGuides, visibleUrgentGuidance } from "@/content/patientTools";
import { AftercareCompanion } from "@/components/patient-tools/AftercareCompanion";
import { DraftMarker, ReviewedBy } from "@/components/patient-tools/ReviewNote";
import { PlainLinks } from "@/components/patient-tools/ToolLinks";
import { Unavailable } from "@/components/patient-tools/Unavailable";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container, PageHeader, Section } from "@/components/ui";
import { pt } from "@/components/patientToolsTheme";

interface Props {
  params: Promise<{ slug: string }>;
}

// These addresses are printed on cards. A guide that isn't published still has a page, which
// tells patients how to reach the clinic (see Unavailable). Static export needs at least one.
export const generateStaticParams = () => (allGuideSlugs.length ? allGuideSlugs : ["none"]).map((slug) => ({ slug }));

const load = (slug: string) => visibleGuides.find((g) => g.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = load(slug);
  return createPageMetadata({
    title: guide ? `${guide.title} | ${clinicConfig.name}` : `Aftercare Guide | ${clinicConfig.name}`,
    description: guide?.metaDescription ?? "This aftercare guide isn't available right now. Please call the clinic for advice.",
    path: `/aftercare/${slug}`,
    noIndex: !guide || isPreview(guide.review, reviews.urgent),
  });
}

export default async function AftercareGuidePage({ params }: Props) {
  const { slug } = await params;
  if (!allGuideSlugs.includes(slug) && slug !== "none") notFound();
  const guide = load(slug);
  if (!guide || !visibleUrgentGuidance) {
    return (
      <>
        <PageHeader crumbs={[{ name: "Aftercare", path: "/aftercare" }, { name: "Guide", path: `/aftercare/${slug}` }]} eyebrow="Aftercare" title="We're updating this guide." />
        <Unavailable message="Please follow the instructions your dentist gave you." />
      </>
    );
  }
  const { review, ...content } = guide;

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Aftercare", path: "/aftercare" },
          { name: guide.treatmentName, path: `/aftercare/${slug}` },
        ]}
        eyebrow="Your recovery guide"
        title={guide.title}
        intro="Let's take it one day at a time."
      />
      <DraftMarker reviews={[review, reviews.urgent]} />
      <Section tone="soft" className={pt.section}>
        <Container>
          <div className="pt-no-print mb-10 max-w-3xl">
            <p className="text-xl leading-relaxed text-charcoal">{guide.intro}</p>
          </div>
          <AftercareCompanion guide={content} urgent={visibleUrgentGuidance} contact={clinicContact} />
          <ReviewedBy review={review} className="mt-8" />
        </Container>
      </Section>
      {guide.faqs.length > 0 && (
        <Section tone="white" className={`pt-no-print ${pt.section}`}>
          <Container narrow>
            <h2 className={`mb-8 ${pt.h2}`}>Common questions</h2>
            <FAQAccordion faqs={guide.faqs} />
            {guide.serviceSlug && (
              <div className="mt-10">
                <PlainLinks links={serviceLinks([guide.serviceSlug]).map((l) => ({ href: l.href, title: `More about ${l.title.toLowerCase()}` }))} />
              </div>
            )}
          </Container>
        </Section>
      )}
    </>
  );
}
