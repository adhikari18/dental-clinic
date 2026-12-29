import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, dentists, testimonials, generalFaqs } from "@/content/clinicConfig";
import { toolCards } from "@/content/patientTools";
import { featuredHomeServices } from "@/content/services";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { DentistProfile } from "@/components/DentistProfile";
import { FAQAccordion } from "@/components/FAQAccordion";
import { VisitInfo } from "@/components/ContactInformation";
import { FinalCTASection } from "@/components/FinalCTASection";
import { ToolShowcase } from "@/components/ToolShowcase";
import { Container, Section, SectionTitle, Ornament, Eyebrow } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Dentist in ${clinicConfig.cityState} | ${clinicConfig.name} — Family & Cosmetic Dentistry`,
  description: `A gentle, modern family and cosmetic dentist in ${clinicConfig.cityState}. Preventive care, dental implants, crowns, veneers and same-day emergency appointments at ${clinicConfig.name}.`,
  path: "/",
});

const principles = [
  { title: "Conservative by default", text: "We protect healthy tooth structure and recommend only what you need." },
  { title: "You see what we see", text: "Chairside photos and digital images, explained in plain language." },
  { title: "Clear costs up front", text: "A written estimate before any treatment, including insurance." },
];
const numerals = ["I", "II", "III"];

const link =
  "inline-block border-b border-secondary pb-1 text-[13px] uppercase tracking-[0.2em] text-primary hover:text-secondary-dark";

export default function HomePage() {
  const verifiedQuotes = testimonials.filter((t) => t.consentConfirmed);

  return (
    <>
      <Hero />

      {/* Introduction */}
      <Section tone="soft" labelledBy="intro-heading">
        <Container narrow className="text-center">
          <Ornament className="justify-center" />
          <h2 id="intro-heading" className="mt-8 font-heading text-3xl leading-[1.2] sm:text-5xl">
            Dental care that feels <em>calm, clear</em> and unhurried.
          </h2>
          <div className="mx-auto mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-charcoal-muted">
            <p>
              {clinicConfig.name} is a family and cosmetic practice in {clinicConfig.cityState}. We take the time to
              listen, explain your options, and plan care around you.
            </p>
            <p>
              Whether you&apos;re due for a cleaning, worried about a toothache, or thinking about changing your smile,
              you&apos;re in good hands.
            </p>
          </div>
        </Container>
      </Section>

      {/* Patient tools */}
      {toolCards.length > 0 && (
        <Section tone="sand" labelledBy="tools-heading">
          <Container>
            <SectionTitle id="tools-heading" eyebrow="Patient tools" title="How can we help you today?" center />
            <div className="mt-16">
              <ToolShowcase tools={toolCards} />
            </div>
          </Container>
        </Section>
      )}

      {/* Signature treatments */}
      <Section tone="white" labelledBy="services-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-40">
                <div className="relative aspect-[3/4] overflow-hidden rounded-arch bg-surface-sand">
                  <Image
                    src="/images/treatment-suite.jpg"
                    alt={`Treatment room at ${clinicConfig.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SectionTitle id="services-heading" eyebrow="Treatments" title="Care for every stage of your smile." />
              <ul className="mt-10 border-t border-surface-sand">
                {featuredHomeServices.map((s, i) => (
                  <ServiceCard key={s.slug} service={s} index={i} />
                ))}
              </ul>
              <Link href="/services" className={`${link} mt-10`}>
                View all treatments
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Dentist */}
      <Section tone="sand">
        <Container>
          <DentistProfile dentist={dentists[0]} />
        </Container>
      </Section>

      {/* Principles */}
      <Section tone="soft" labelledBy="why-heading">
        <Container>
          <SectionTitle id="why-heading" eyebrow="Why patients choose us" title="Three simple promises." center />
          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-surface-sand">
            {principles.map((p, i) => (
              <div key={p.title} className="text-center md:px-10">
                <p className="font-heading text-4xl italic text-secondary-dark">{numerals[i]}</p>
                <h3 className="mt-4 font-heading text-2xl">{p.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {verifiedQuotes.length > 0 && (
        <Section tone="dark">
          <Container narrow>
            <figure className="text-center">
              <blockquote className="font-heading text-2xl italic leading-snug !text-white sm:text-4xl">
                &ldquo;{verifiedQuotes[0].quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 text-[13px] uppercase tracking-[0.22em] text-secondary-light">
                {verifiedQuotes[0].patientIdentifier} · {verifiedQuotes[0].sourceLabel}
              </figcaption>
            </figure>
          </Container>
        </Section>
      )}

      {/* Getting started */}
      <Section tone="white" labelledBy="start-heading">
        <Container>
          <SectionTitle id="start-heading" eyebrow="Getting started" title="Make your first visit easy." center />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "New patients",
                text: "Your first visit is unhurried: a conversation, digital images, a gentle exam and a clear plan.",
                href: "/new-patients",
                cta: "What to expect",
              },
              {
                title: "Insurance & payment",
                text: "We'll help you understand your benefits and offer options if you don't have coverage.",
                href: "/insurance-financing",
                cta: "Coverage & payment options",
              },
            ].map((c) => (
              <div key={c.href} className="border border-surface-sand p-10 text-center sm:p-14">
                <h3 className="font-heading text-3xl">{c.title}</h3>
                <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-charcoal-muted">{c.text}</p>
                <Link href={c.href} className={`${link} mt-8`}>
                  {c.cta}
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="soft" labelledBy="faq-heading">
        <Container narrow>
          <SectionTitle id="faq-heading" eyebrow="FAQ" title="Questions, answered." center />
          <div className="mt-14">
            <FAQAccordion faqs={generalFaqs.slice(0, 4)} />
          </div>
          <p className="mt-10 text-center">
            <Link href="/faq" className={link}>
              More questions
            </Link>
          </p>
        </Container>
      </Section>

      {/* Visit */}
      <section aria-labelledby="visit-heading" className="grid bg-primary lg:grid-cols-2">
        <div className="px-6 py-20 sm:px-14 sm:py-28 lg:px-20">
          <Eyebrow light>Visit</Eyebrow>
          <h2 id="visit-heading" className="mt-5 font-heading text-3xl !text-white sm:text-5xl">
            Find us in the heart of town.
          </h2>
          <div className="mt-12">
            <VisitInfo dark />
          </div>
        </div>
        <div className="relative min-h-[360px] bg-primary-dark">
          <Image
            src="/images/clinic-hero.jpg"
            alt={`Reception lounge at ${clinicConfig.name}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <FinalCTASection uiLocation="home_bottom" />
    </>
  );
}
