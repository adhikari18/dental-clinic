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

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function Chapter({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-surface-sand py-14">
      <p className="font-heading text-lg italic text-secondary-dark">{numerals[n]}</p>
      <h2 className="mt-2 font-heading text-3xl sm:text-4xl">{title}</h2>
      <div className="mt-7 space-y-5">{children}</div>
    </section>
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

      <Section tone="soft" className="!pb-10 !pt-6 sm:!pt-10">
        <Container narrow>
          <Chapter n={0} title="Overview">
            {s.patientFriendlyIntro.map((p, i) => (
              <p key={i} className={i === 0 ? "font-heading text-xl leading-relaxed text-primary" : "text-lg leading-relaxed text-charcoal"}>
                {p}
              </p>
            ))}
            <CompareOptions links={comparisonLinksForService(s.slug)} />
          </Chapter>

          <Chapter n={1} title="Who it's for">
            <PlainList items={s.whoMayBenefit} />
            <h3 className="pt-4 font-heading text-xl">Common reasons</h3>
            <PlainList items={s.symptomsOrReasons} />
          </Chapter>

          <Chapter n={2} title="What to expect">
            <ol className="relative space-y-8 border-l border-secondary/50 pl-8">
              {s.whatToExpect.map((step) => (
                <li key={step.stepNumber} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[37px] top-2 h-2.5 w-2.5 rotate-45 border border-secondary bg-surface-soft"
                  />
                  <p className="text-[12px] uppercase tracking-[0.24em] text-secondary-dark">Step {step.stepNumber}</p>
                  <h3 className="mt-1 font-heading text-xl">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-charcoal-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </Chapter>

          <Chapter n={3} title="Benefits & considerations">
            <PlainList items={s.benefits} />
            <h3 className="pt-4 font-heading text-xl">Worth knowing</h3>
            <PlainList items={s.considerations} />
          </Chapter>

          <Chapter n={4} title="Aftercare">
            <PlainList items={s.recoveryAndAftercare} />
          </Chapter>

          {tools.length > 0 && (
            <Chapter n={5} title="Before and after your visit">
              <ToolLinks links={tools} />
            </Chapter>
          )}

          <Chapter n={tools.length ? 6 : 5} title="Cost & insurance">
            <p className="text-lg leading-relaxed text-charcoal">{s.costAndInsuranceNote}</p>
            <Link
              href="/insurance-financing"
              className="inline-block border-b border-secondary pb-1 text-[13px] uppercase tracking-[0.2em] text-primary hover:text-secondary-dark"
            >
              Insurance &amp; payment options
            </Link>
          </Chapter>

          <Chapter n={tools.length ? 7 : 6} title="Questions">
            <FAQAccordion faqs={s.faqs} />
          </Chapter>

          {related.length > 0 && (
            <section className="border-t border-surface-sand py-14 text-center">
              <h2 className="font-heading text-2xl">Related care</h2>
              <ul className="mt-6 flex flex-wrap justify-center gap-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/services/${r.slug}`}
                      className="inline-block border border-surface-sand bg-white px-5 py-3 font-heading text-lg text-primary transition-colors hover:border-secondary"
                    >
                      {r.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Container>
      </Section>

      <FinalCTASection uiLocation={`service_${s.slug}`} />
    </>
  );
}
