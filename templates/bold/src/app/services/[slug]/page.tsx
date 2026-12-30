import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Phone } from "lucide-react";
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
import { ServiceIcon } from "@/components/ServiceIcon";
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

function Block({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 rounded-[1.75rem] border border-surface-sand bg-white p-7 sm:p-10 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4">
        <p className="font-heading text-sm font-bold text-charcoal-subtle">{String(n).padStart(2, "0")}</p>
        <h2 className="mt-1 font-heading text-3xl font-bold leading-tight">{title}</h2>
      </div>
      <div className="space-y-4 md:col-span-8">{children}</div>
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
          <CTAButton href="/book-appointment" variant="lime" size="lg" uiLocation={`service_hero_${s.slug}`}>
            Book a Visit <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </CTAButton>
          <CTAButton
            href={clinicConfig.contact.phoneHref}
            variant="ghost-light"
            size="lg"
            eventName="call_click"
            uiLocation={`service_call_${s.slug}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {clinicConfig.contact.phoneDisplay}
          </CTAButton>
        </div>
      </PageHeader>

      <Section tone="soft" className="!py-3">
        <Container className="!px-2 sm:!px-3">
          {/* At a glance */}
          <div className="grid gap-3 md:grid-cols-3">
            <div className="flex flex-col rounded-[1.75rem] bg-secondary p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-secondary">
                <ServiceIcon name={s.iconName} className="h-6 w-6" />
              </span>
              <p className="mt-8 font-heading text-sm font-bold uppercase tracking-wide text-primary/70">Treatment</p>
              <p className="font-heading text-2xl font-bold text-primary">{s.shortTitle}</p>
            </div>
            <div className="flex flex-col rounded-[1.75rem] bg-white p-7">
              <p className="font-heading text-sm font-bold uppercase tracking-wide text-charcoal-subtle">The visit</p>
              <p className="mt-2 font-heading text-6xl font-bold text-primary">{s.whatToExpect.length}</p>
              <p className="text-charcoal-muted">clear steps, explained before we begin</p>
            </div>
            <div className="flex flex-col rounded-[1.75rem] bg-primary p-7 text-white">
              <p className="font-heading text-sm font-bold uppercase tracking-wide text-white/70">Next step</p>
              <p className="mt-2 font-heading text-2xl font-bold">Request a time that works for you.</p>
              <CTAButton href="/book-appointment" variant="lime" className="mt-auto w-fit" uiLocation={`service_glance_${s.slug}`}>
                Book now <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </CTAButton>
            </div>
          </div>

          <div className="mt-3 space-y-3">
            <Block n={1} title="Overview">
              {s.patientFriendlyIntro.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
              <CompareOptions links={comparisonLinksForService(s.slug)} />
            </Block>

            <Block n={2} title="Who it's for">
              <PlainList items={s.whoMayBenefit} />
              <h3 className="pt-4 font-heading text-xl font-bold">Common reasons</h3>
              <PlainList items={s.symptomsOrReasons} />
            </Block>

            <Block n={3} title="What to expect">
              <ol className="space-y-3">
                {s.whatToExpect.map((step) => (
                  <li key={step.stepNumber} className="flex gap-5 rounded-2xl bg-surface-soft p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary font-heading font-bold text-secondary">
                      {step.stepNumber}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold">{step.title}</h3>
                      <p className="mt-1 text-base leading-relaxed text-charcoal-muted">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <Block n={4} title="Benefits & considerations">
              <PlainList items={s.benefits} />
              <h3 className="pt-4 font-heading text-xl font-bold">Worth knowing</h3>
              <PlainList items={s.considerations} />
            </Block>

            <Block n={5} title="Aftercare">
              <PlainList items={s.recoveryAndAftercare} />
            </Block>

            {tools.length > 0 && (
              <Block n={6} title="Before and after your visit">
                <ToolLinks links={tools} />
              </Block>
            )}

            <Block n={tools.length ? 7 : 6} title="Cost & insurance">
              <p className="text-base leading-relaxed">{s.costAndInsuranceNote}</p>
              <Link
                href="/insurance-financing"
                className="inline-flex items-center gap-2 font-heading font-bold text-primary underline decoration-secondary decoration-4 underline-offset-4"
              >
                Insurance &amp; payment options <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Block>

            <Block n={tools.length ? 8 : 7} title="Questions">
              <FAQAccordion faqs={s.faqs} />
            </Block>

            {related.length > 0 && (
              <section className="rounded-[1.75rem] bg-primary p-7 sm:p-10">
                <h2 className="font-heading text-3xl font-bold !text-white">Related care</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/services/${r.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 font-heading font-bold text-white hover:bg-secondary hover:text-primary"
                      >
                        {r.shortTitle} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation={`service_${s.slug}`} />
    </>
  );
}
