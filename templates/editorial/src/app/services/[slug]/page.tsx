import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { allOfferedServices, getServiceBySlug, getRelatedServices } from "@/content/services";
import { clinicConfig } from "@/content/clinicConfig";
import { comparisonLinksForService, toolLinksForService } from "@/content/patientTools";
import { createPageMetadata } from "@/lib/seo";
import { getServicePageSchema } from "@/lib/structuredData";
import { CTAButton } from "@/components/CTAButton";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTASection } from "@/components/FinalCTASection";
import { JsonLd } from "@/components/JsonLd";
import { CompareOptions, ToolLinks } from "@/components/patient-tools/ToolLinks";
import { Container, Section, PageHeader, PlainList } from "@/components/ui";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allOfferedServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) {
    return createPageMetadata({
      title: `Service Not Found | ${clinicConfig.name}`,
      description: "This service page could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }
  return createPageMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
  });
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t border-surface-sand py-12 md:grid-cols-12 md:gap-12">
      <h2 className="font-heading text-2xl font-semibold md:col-span-4">{title}</h2>
      <div className="space-y-4 md:col-span-8">{children}</div>
    </div>
  );
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) notFound();
  const related = getRelatedServices(s.relatedServiceSlugs);
  const tools = toolLinksForService(s.slug);

  return (
    <>
      <JsonLd data={getServicePageSchema(s)} />
      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.shortTitle, path: `/services/${s.slug}` },
        ]}
        eyebrow={s.categoryLabel}
        title={s.title}
        intro={s.heroTagline}
      >
        <div className="flex flex-col gap-3 pt-4 sm:flex-row">
          <CTAButton href="/book-appointment" size="lg" uiLocation={`service_hero_${s.slug}`}>
            Book a Visit
          </CTAButton>
          <CTAButton
            href={clinicConfig.contact.phoneHref}
            variant="outline"
            size="lg"
            eventName="call_click"
            uiLocation={`service_call_${s.slug}`}
          >
            {clinicConfig.contact.phoneDisplay}
          </CTAButton>
        </div>
      </PageHeader>

      <Section tone="soft" className="!py-8 sm:!py-12">
        <Container>
          <Block title="Overview">
            {s.patientFriendlyIntro.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-charcoal">
                {p}
              </p>
            ))}
            <CompareOptions links={comparisonLinksForService(s.slug)} />
          </Block>

          <Block title="Who it&apos;s for">
            <PlainList items={s.whoMayBenefit} />
            <h3 className="pt-4 font-heading text-lg font-semibold">Common reasons</h3>
            <PlainList items={s.symptomsOrReasons} />
          </Block>

          <Block title="What to expect">
            <ol className="space-y-8">
              {s.whatToExpect.map((step) => (
                <li key={step.stepNumber} className="flex gap-5">
                  <span className="font-heading text-xl text-secondary-dark">
                    {String(step.stepNumber).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-charcoal-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="Benefits &amp; considerations">
            <PlainList items={s.benefits} />
            <h3 className="pt-4 font-heading text-lg font-semibold">Worth knowing</h3>
            <PlainList items={s.considerations} />
          </Block>

          <Block title="Aftercare">
            <PlainList items={s.recoveryAndAftercare} />
          </Block>

          {tools.length > 0 && (
            <Block title="Before and after your visit">
              <ToolLinks links={tools} />
            </Block>
          )}

          <Block title="Cost &amp; insurance">
            <p className="text-base leading-relaxed text-charcoal">{s.costAndInsuranceNote}</p>
            <Link
              href="/insurance-financing"
              className="inline-block font-medium text-primary underline underline-offset-4"
            >
              Insurance &amp; payment options
            </Link>
          </Block>

          <Block title="Questions">
            <FAQAccordion faqs={s.faqs} />
          </Block>

          {related.length > 0 && (
            <Block title="Related care">
              <ul className="space-y-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/services/${r.slug}`}
                      className="font-heading text-lg text-primary underline underline-offset-4"
                    >
                      {r.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </Container>
      </Section>

      <FinalCTASection uiLocation={`service_${s.slug}`} />
    </>
  );
}
