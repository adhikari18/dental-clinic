import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Phone, Clock, ArrowRight } from "lucide-react";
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

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="rounded-[2rem] border border-surface-sand bg-white p-7 shadow-card sm:p-10">
      <h2 id={id} className="font-heading text-2xl font-extrabold sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5 space-y-4">{children}</div>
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
          <CTAButton href="/book-appointment" variant="sunny" size="lg" uiLocation={`service_hero_${s.slug}`}>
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

      <Section tone="soft" className="!py-12 sm:!py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <Block id="overview" title="Overview">
                {s.patientFriendlyIntro.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-charcoal">
                    {p}
                  </p>
                ))}
                <CompareOptions links={comparisonLinksForService(s.slug)} />
              </Block>

              <Block id="who" title="Who it's for">
                <PlainList items={s.whoMayBenefit} />
                <h3 className="pt-4 font-heading text-lg font-extrabold">Common reasons</h3>
                <PlainList items={s.symptomsOrReasons} />
              </Block>

              <Block id="expect" title="What to expect">
                <ol className="space-y-6">
                  {s.whatToExpect.map((step) => (
                    <li key={step.stepNumber} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-heading font-extrabold text-primary-dark">
                        {step.stepNumber}
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-extrabold">{step.title}</h3>
                        <p className="mt-1 text-base leading-relaxed text-charcoal-muted">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block id="benefits" title="Benefits & considerations">
                <PlainList items={s.benefits} />
                <h3 className="pt-4 font-heading text-lg font-extrabold">Worth knowing</h3>
                <PlainList items={s.considerations} />
              </Block>

              <Block id="aftercare" title="Aftercare">
                <PlainList items={s.recoveryAndAftercare} />
              </Block>

              {tools.length > 0 && (
                <Block id="tools" title="Before and after your visit">
                  <ToolLinks links={tools} />
                </Block>
              )}

              <Block id="cost" title="Cost & insurance">
                <p className="text-base leading-relaxed text-charcoal">{s.costAndInsuranceNote}</p>
                <Link href="/insurance-financing" className="inline-block font-bold text-primary underline underline-offset-4">
                  Insurance &amp; payment options
                </Link>
              </Block>

              <section aria-labelledby="questions" className="pt-4">
                <h2 id="questions" className="mb-6 font-heading text-2xl font-extrabold sm:text-3xl">
                  Questions
                </h2>
                <FAQAccordion faqs={s.faqs} />
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-32">
                <div className="rounded-[2rem] bg-primary p-7 text-white">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-secondary">
                    <ServiceIcon name={s.iconName} className="h-7 w-7" />
                  </span>
                  <p className="mt-4 font-heading text-2xl font-extrabold">Ready when you are.</p>
                  <p className="mt-2 text-white/85">Request a time for {s.shortTitle.toLowerCase()} and we&apos;ll confirm by phone.</p>
                  <div className="mt-6 grid gap-3">
                    <CTAButton href="/book-appointment" variant="sunny" uiLocation={`service_sidebar_${s.slug}`}>
                      Book a Visit
                    </CTAButton>
                    <CTAButton
                      href={clinicConfig.contact.phoneHref}
                      variant="ghost-light"
                      eventName="call_click"
                      uiLocation={`service_sidebar_call_${s.slug}`}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" /> {clinicConfig.contact.phoneDisplay}
                    </CTAButton>
                  </div>
                  <div className="mt-6 space-y-1 border-t border-white/20 pt-5 text-sm text-white/85">
                    <p className="flex items-center gap-2 font-bold text-white">
                      <Clock className="h-4 w-4 text-secondary" aria-hidden="true" /> Hours
                    </p>
                    {clinicConfig.hours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.isClosed ? "Closed" : h.hours}
                      </p>
                    ))}
                  </div>
                </div>

                {related.length > 0 && (
                  <div className="rounded-[2rem] border border-surface-sand bg-white p-7 shadow-card">
                    <h2 className="font-heading text-xl font-extrabold">Related care</h2>
                    <ul className="mt-4 space-y-2">
                      {related.map((r) => (
                        <li key={r.slug}>
                          <Link
                            href={`/services/${r.slug}`}
                            className="flex items-center justify-between gap-3 rounded-2xl bg-surface-soft px-4 py-3 font-semibold text-primary hover:bg-sky-subtle"
                          >
                            {r.shortTitle}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation={`service_${s.slug}`} />
    </>
  );
}
