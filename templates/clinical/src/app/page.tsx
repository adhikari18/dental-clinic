import Image from "next/image";
import Link from "next/link";
import { Stethoscope, ScanLine, FileCheck2, Armchair, ArrowRight, ShieldCheck, Eye, Receipt, Phone } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, dentists, testimonials, generalFaqs } from "@/content/clinicConfig";
import { toolCards } from "@/content/patientTools";
import { featuredHomeServices, serviceCategories, getServicesByCategory } from "@/content/services";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { DentistProfile } from "@/components/DentistProfile";
import { FAQAccordion } from "@/components/FAQAccordion";
import { VisitInfo } from "@/components/ContactInformation";
import { FinalCTASection } from "@/components/FinalCTASection";
import { ToolShowcase } from "@/components/ToolShowcase";
import { CTAButton } from "@/components/CTAButton";
import { Container, Section, SectionTitle } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Dentist in ${clinicConfig.cityState} | ${clinicConfig.name} — Family & Cosmetic Dentistry`,
  description: `A gentle, modern family and cosmetic dentist in ${clinicConfig.cityState}. Preventive care, dental implants, crowns, veneers and same-day emergency appointments at ${clinicConfig.name}.`,
  path: "/",
});

const trustIcons = [Stethoscope, ScanLine, FileCheck2, Armchair];

const principles = [
  { title: "Conservative by default", text: "We protect healthy tooth structure and recommend only what you need.", Icon: ShieldCheck },
  { title: "You see what we see", text: "Chairside photos and digital images, explained in plain language.", Icon: Eye },
  { title: "Clear costs up front", text: "A written estimate before any treatment, including insurance.", Icon: Receipt },
];

const steps = [
  { title: "Welcome", text: "A friendly check-in and a quick look around." },
  { title: "Conversation", text: "We talk through your health, comfort and goals first." },
  { title: "Imaging & exam", text: "Digital images and a gentle exam, shown on screen." },
  { title: "Your plan", text: "A clear plan and written estimate. No pressure." },
];

export default function HomePage() {
  const verifiedQuotes = testimonials.filter((t) => t.consentConfirmed);

  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section aria-label="Why patients trust us" className="relative z-10 -mt-14">
        <Container>
          <ul className="grid divide-y divide-surface-sand rounded-2xl border border-surface-sand bg-white shadow-editorial sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {clinicConfig.trustIndicators.map((t, i) => {
              const Icon = trustIcons[i % trustIcons.length];
              return (
                <li key={t.label} className="flex gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary-subtle text-secondary-dark">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-heading text-[15px] font-bold text-primary">{t.label}</span>
                    <span className="mt-1 block text-sm leading-snug text-charcoal-muted">{t.detail}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Patient tools */}
      {toolCards.length > 0 && (
        <Section tone="soft" labelledBy="tools-heading" className="!pb-0">
          <Container>
            <SectionTitle id="tools-heading" eyebrow="Patient tools" title="How can we help you today?" />
            <div className="mt-10">
              <ToolShowcase tools={toolCards} />
            </div>
          </Container>
        </Section>
      )}

      {/* Introduction */}
      <Section tone="soft" labelledBy="intro-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-6">
              <SectionTitle id="intro-heading" eyebrow="About the practice" title="Dental care that feels calm, clear and unhurried." />
              <p className="text-lg leading-relaxed text-charcoal-muted">
                {clinicConfig.name} is a family and cosmetic practice in {clinicConfig.cityState}. We take the time to
                listen, explain your options, and plan care around you.
              </p>
              <p className="text-lg leading-relaxed text-charcoal-muted">
                Whether you&apos;re due for a cleaning, worried about a toothache, or thinking about changing your
                smile, you&apos;re in good hands.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 font-heading font-bold text-primary hover:underline">
                About our practice <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-surface-sand shadow-card lg:col-span-6">
              <Image
                src="/images/treatment-suite.jpg"
                alt={`Treatment room at ${clinicConfig.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section tone="white" labelledBy="services-heading">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              id="services-heading"
              eyebrow="Services"
              title="Care for every stage of your smile."
              intro="Preventive, restorative and cosmetic dentistry under one roof."
            />
            <CTAButton href="/services" variant="outline" uiLocation="home_services_all">
              View all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CTAButton>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredHomeServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </ul>

          <h3 className="mt-16 font-heading text-xl font-bold">Browse by category</h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((cat) => {
              const list = getServicesByCategory(cat.slug);
              return (
                <li key={cat.slug} className="rounded-xl bg-surface-soft p-6">
                  <Link href={`/services#${cat.slug}`} className="font-heading text-lg font-bold text-primary hover:underline">
                    {cat.title}
                  </Link>
                  <p className="mt-1 text-sm text-charcoal-muted">{list.length} treatments</p>
                  <ul className="mt-4 space-y-1.5 text-[15px]">
                    {list.slice(0, 4).map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="text-charcoal hover:text-primary hover:underline">
                          {s.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Technology */}
      <Section tone="dark" labelledBy="tech-heading">
        <Container>
          <SectionTitle
            id="tech-heading"
            eyebrow="Technology"
            title="Modern tools, gentler visits."
            intro="Precise diagnostics mean fewer surprises, more comfortable treatment and results that last."
            light
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {clinicConfig.technologyHighlights.map((t, i) => (
              <li key={t.name} className="rounded-xl border border-white/10 bg-white/5 p-7">
                <p className="font-heading text-sm font-bold text-secondary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-heading text-xl font-bold !text-white">{t.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{t.patientBenefit}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Dentist */}
      <Section tone="soft">
        <Container>
          <DentistProfile dentist={dentists[0]} />
        </Container>
      </Section>

      {/* Principles */}
      <Section tone="white" labelledBy="why-heading">
        <Container>
          <SectionTitle id="why-heading" eyebrow="Why patients choose us" title="Three simple promises." center />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map(({ title, text, Icon }) => (
              <div key={title} className="rounded-xl border border-surface-sand p-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary-subtle text-secondary-dark">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-charcoal-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {verifiedQuotes.length > 0 && (
        <Section tone="sand">
          <Container narrow>
            <figure className="rounded-2xl bg-white p-10 shadow-card">
              <blockquote className="font-heading text-2xl font-bold leading-snug text-primary sm:text-3xl">
                &ldquo;{verifiedQuotes[0].quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-charcoal-muted">
                {verifiedQuotes[0].patientIdentifier} · {verifiedQuotes[0].sourceLabel}
              </figcaption>
            </figure>
          </Container>
        </Section>
      )}

      {/* Getting started */}
      <Section tone="sand" labelledBy="start-heading">
        <Container>
          <SectionTitle id="start-heading" eyebrow="Getting started" title="Make your first visit easy." />
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
            <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-0.5 bg-secondary-light md:block" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-4 border-surface-sandLight bg-primary font-heading font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-charcoal-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <Link href="/new-patients" className="group rounded-xl border border-surface-sand bg-white p-8 shadow-card hover:border-secondary">
              <h3 className="font-heading text-xl font-bold">New patients</h3>
              <p className="mt-2 text-base leading-relaxed text-charcoal-muted">
                Your first visit is unhurried: a conversation, digital images, a gentle exam and a clear plan.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-secondary-dark">
                What to expect <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
            <Link href="/insurance-financing" className="group rounded-xl border border-surface-sand bg-white p-8 shadow-card hover:border-secondary">
              <h3 className="font-heading text-xl font-bold">Insurance &amp; payment</h3>
              <p className="mt-2 text-base leading-relaxed text-charcoal-muted">
                We&apos;ll help you understand your benefits and offer options if you don&apos;t have coverage.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-secondary-dark">
                Coverage &amp; payment options <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="white" labelledBy="faq-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              <SectionTitle id="faq-heading" eyebrow="FAQ" title="Questions, answered." />
              <div className="rounded-xl bg-secondary-subtle p-6">
                <p className="font-heading font-bold text-primary">Still have a question?</p>
                <p className="mt-1 text-[15px] text-charcoal-muted">Our team is happy to help during office hours.</p>
                <a href={clinicConfig.contact.phoneHref} className="mt-4 inline-flex items-center gap-2 font-heading font-bold text-primary hover:underline">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {clinicConfig.contact.phoneDisplay}
                </a>
              </div>
              <Link href="/faq" className="inline-flex items-center gap-2 font-semibold text-secondary-dark hover:underline">
                More questions <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion faqs={generalFaqs.slice(0, 4)} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Visit */}
      <Section tone="soft" labelledBy="visit-heading">
        <Container>
          <SectionTitle id="visit-heading" eyebrow="Visit" title="Find us in the heart of town." />
          <div className="mt-12">
            <VisitInfo />
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation="home_bottom" />
    </>
  );
}
