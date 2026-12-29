import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, dentists, testimonials, generalFaqs } from "@/content/clinicConfig";
import { toolCards } from "@/content/patientTools";
import { featuredHomeServices } from "@/content/services";
import { Hero } from "@/components/Hero";
import { ServiceRow } from "@/components/ServiceCard";
import { DentistProfile } from "@/components/DentistProfile";
import { FAQAccordion } from "@/components/FAQAccordion";
import { VisitInfo } from "@/components/ContactInformation";
import { FinalCTASection } from "@/components/FinalCTASection";
import { ToolShowcase } from "@/components/ToolShowcase";
import { Container, Section, SectionTitle } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Dentist in ${clinicConfig.cityState} | ${clinicConfig.name} — Family & Cosmetic Dentistry`,
  description: `A gentle, modern family and cosmetic dentist in ${clinicConfig.cityState}. Preventive care, dental implants, crowns, veneers and same-day emergency appointments at ${clinicConfig.name}.`,
  path: "/",
});

const principles = [
  {
    title: "Conservative by default",
    text: "We protect healthy tooth structure and recommend only what you need.",
  },
  {
    title: "You see what we see",
    text: "Chairside photos and digital images, explained in plain language.",
  },
  {
    title: "Clear costs up front",
    text: "A written estimate before any treatment, including insurance.",
  },
];

export default function HomePage() {
  const verifiedQuotes = testimonials.filter((t) => t.consentConfirmed);

  return (
    <>
      <Hero />

      {/* Patient tools */}
      {toolCards.length > 0 && (
        <Section tone="soft" labelledBy="tools-heading">
          <Container>
            <SectionTitle id="tools-heading" eyebrow="Patient tools" title="How can we help you today?" />
            <div className="mt-14">
              <ToolShowcase tools={toolCards} />
            </div>
          </Container>
        </Section>
      )}

      {/* Introduction */}
      <Section tone="white" labelledBy="intro-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <h2
              id="intro-heading"
              className="font-heading text-3xl font-semibold leading-tight sm:text-5xl lg:col-span-6"
            >
              Dental care that feels calm, clear and unhurried.
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal-muted lg:col-span-6">
              <p>
                {clinicConfig.name} is a family and cosmetic practice in{" "}
                {clinicConfig.cityState}. We take the time to listen, explain your
                options, and plan care around you.
              </p>
              <p>
                Whether you&apos;re due for a cleaning, worried about a toothache, or
                thinking about changing your smile, you&apos;re in good hands.
              </p>
            </div>
          </div>
          <div className="relative mt-16 aspect-[16/8] overflow-hidden rounded-3xl bg-surface-sand">
            <Image
              src="/images/treatment-suite.jpg"
              alt={`Treatment room at ${clinicConfig.name}`}
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section tone="soft" labelledBy="services-heading">
        <Container>
          <SectionTitle
            id="services-heading"
            eyebrow="Services"
            title="Care for every stage of your smile."
          />
          <ul className="mt-14">
            {featuredHomeServices.map((s, i) => (
              <ServiceRow key={s.slug} service={s} index={i} />
            ))}
          </ul>
          <Link
            href="/services"
            className="mt-10 inline-block font-heading font-medium text-primary underline underline-offset-4"
          >
            View all services
          </Link>
        </Container>
      </Section>

      {/* Dentist */}
      <Section tone="white">
        <Container>
          <DentistProfile dentist={dentists[0]} />
        </Container>
      </Section>

      {/* Principles */}
      <Section tone="sand" labelledBy="why-heading">
        <Container>
          <SectionTitle
            id="why-heading"
            eyebrow="Why patients choose us"
            title="Three simple promises."
          />
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title}>
                <p className="font-heading text-sm text-secondary-dark">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-heading text-2xl font-medium">{p.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Verified testimonials only */}
      {verifiedQuotes.length > 0 && (
        <Section tone="white">
          <Container narrow>
            <figure>
              <blockquote className="font-heading text-2xl font-medium leading-snug text-primary sm:text-4xl">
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
      <Section tone="soft" labelledBy="start-heading">
        <Container>
          <SectionTitle id="start-heading" eyebrow="Getting started" title="Make your first visit easy." />
          <div className="mt-14 grid gap-14 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="font-heading text-2xl font-medium">New patients</h3>
              <p className="text-base leading-relaxed text-charcoal-muted">
                Your first visit is unhurried: a conversation, digital images, a gentle
                exam and a clear plan.
              </p>
              <Link href="/new-patients" className="inline-block font-medium text-primary underline underline-offset-4">
                What to expect
              </Link>
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-2xl font-medium">Insurance &amp; payment</h3>
              <p className="text-base leading-relaxed text-charcoal-muted">
                We&apos;ll help you understand your benefits and offer options if you
                don&apos;t have coverage.
              </p>
              <Link href="/insurance-financing" className="inline-block font-medium text-primary underline underline-offset-4">
                Coverage &amp; payment options
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="white" labelledBy="faq-heading">
        <Container narrow>
          <SectionTitle id="faq-heading" eyebrow="FAQ" title="Questions, answered." />
          <div className="mt-12">
            <FAQAccordion faqs={generalFaqs.slice(0, 4)} />
          </div>
          <Link href="/faq" className="mt-8 inline-block font-medium text-primary underline underline-offset-4">
            More questions
          </Link>
        </Container>
      </Section>

      {/* Visit */}
      <Section tone="sand" labelledBy="visit-heading">
        <Container>
          <SectionTitle id="visit-heading" eyebrow="Visit" title="Find us in the heart of town." />
          <div className="mt-14">
            <VisitInfo />
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation="home_bottom" />
    </>
  );
}
