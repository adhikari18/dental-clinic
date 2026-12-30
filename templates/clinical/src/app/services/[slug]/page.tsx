import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Phone, ArrowRight } from "lucide-react";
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

const toc = [
  { id: "overview", label: "Overview" },
  { id: "who", label: "Who it's for" },
  { id: "expect", label: "What to expect" },
  { id: "benefits", label: "Benefits & considerations" },
  { id: "aftercare", label: "Aftercare" },
  { id: "tools", label: "Before and after your visit" },
  { id: "cost", label: "Cost & insurance" },
  { id: "questions", label: "Questions" },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-32 border-b border-surface-sand py-10 first:pt-0 last:border-0">
      <h2 id={`${id}-h`} className="font-heading text-2xl font-extrabold sm:text-[1.75rem]">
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
            <Phone className="h-4 w-4" aria-hidden="true" />
            {clinicConfig.contact.phoneDisplay}
          </CTAButton>
        </div>
      </PageHeader>

      <Section tone="white" className="!py-12 sm:!py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="space-y-6 lg:sticky lg:top-36">
                <nav aria-label="On this page" className="hidden rounded-xl border border-surface-sand p-5 lg:block">
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">On this page</p>
                  <ul className="mt-3 space-y-1 text-[15px]">
                    {toc.filter((t) => t.id !== "tools" || tools.length > 0).map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="block rounded-md px-2 py-1.5 text-charcoal hover:bg-secondary-subtle hover:text-primary">
                          {t.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="rounded-xl bg-primary p-6 text-white">
                  <p className="font-heading text-lg font-bold">Book {s.shortTitle.toLowerCase()}</p>
                  <p className="mt-1 text-sm text-white/80">We&apos;ll confirm your time by phone.</p>
                  <CTAButton href="/book-appointment" variant="light" className="mt-4 w-full" uiLocation={`service_sidebar_${s.slug}`}>
                    Request Appointment
                  </CTAButton>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9 lg:pl-6">
              <Block id="overview" title="Overview">
                {s.patientFriendlyIntro.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-charcoal">
                    {p}
                  </p>
                ))}
                <CompareOptions links={comparisonLinksForService(s.slug)} />
              </Block>

              <Block id="who" title="Who it's for">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-xl bg-surface-soft p-6">
                    <h3 className="mb-4 font-heading text-lg font-bold">May benefit</h3>
                    <PlainList items={s.whoMayBenefit} />
                  </div>
                  <div className="rounded-xl bg-surface-soft p-6">
                    <h3 className="mb-4 font-heading text-lg font-bold">Common reasons</h3>
                    <PlainList items={s.symptomsOrReasons} />
                  </div>
                </div>
              </Block>

              <Block id="expect" title="What to expect">
                <ol className="space-y-4">
                  {s.whatToExpect.map((step) => (
                    <li key={step.stepNumber} className="flex gap-5 rounded-xl border border-surface-sand p-5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary-subtle font-heading font-bold text-secondary-dark">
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

              <Block id="benefits" title="Benefits & considerations">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="mb-4 font-heading text-lg font-bold !text-[#0B7A54]">Benefits</h3>
                    <PlainList items={s.benefits} />
                  </div>
                  <div>
                    <h3 className="mb-4 font-heading text-lg font-bold">Worth knowing</h3>
                    <PlainList items={s.considerations} />
                  </div>
                </div>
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
                <div className="rounded-xl border-l-4 border-secondary bg-secondary-subtle p-6">
                  <p className="text-base leading-relaxed text-charcoal">{s.costAndInsuranceNote}</p>
                  <Link href="/insurance-financing" className="mt-3 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                    Insurance &amp; payment options <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Block>

              <Block id="questions" title="Questions">
                <FAQAccordion faqs={s.faqs} />
              </Block>

              {related.length > 0 && (
                <section aria-labelledby="related-h" className="pt-10">
                  <h2 id="related-h" className="font-heading text-2xl font-extrabold">
                    Related care
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/services/${r.slug}`}
                          className="flex items-center justify-between gap-3 rounded-lg border border-surface-sand px-4 py-3 font-semibold text-primary hover:border-secondary"
                        >
                          {r.shortTitle}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation={`service_${s.slug}`} />
    </>
  );
}
