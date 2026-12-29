import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, dentists, testimonials, generalFaqs } from "@/content/clinicConfig";
import { toolCards } from "@/content/patientTools";
import { featuredHomeServices } from "@/content/services";
import { Hero } from "@/components/Hero";
import { ServiceTicker } from "@/components/ServiceTicker";
import { ServiceCard } from "@/components/ServiceCard";
import { DentistProfile } from "@/components/DentistProfile";
import { FAQAccordion } from "@/components/FAQAccordion";
import { VisitInfo } from "@/components/ContactInformation";
import { FinalCTASection } from "@/components/FinalCTASection";
import { ToolShowcase } from "@/components/ToolShowcase";
import { Container, Section, SectionTitle, Eyebrow } from "@/components/ui";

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

export default function HomePage() {
  const verifiedQuotes = testimonials.filter((t) => t.consentConfirmed);
  const [lead, ...rest] = featuredHomeServices;

  return (
    <>
      <Hero />
      <ServiceTicker />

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
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <h2 id="intro-heading" className="font-heading text-4xl font-bold leading-[1.02] sm:text-6xl lg:col-span-7">
              Dental care that feels calm, clear and unhurried.
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal-muted lg:col-span-5 lg:pt-3">
              <p>
                {clinicConfig.name} is a family and cosmetic practice in {clinicConfig.cityState}. We take the time to
                listen, explain your options, and plan care around you.
              </p>
              <p>
                Whether you&apos;re due for a cleaning, worried about a toothache, or thinking about changing your smile,
                you&apos;re in good hands.
              </p>
            </div>
          </div>
          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[2rem] bg-surface-sand sm:aspect-[21/9]">
            <Image
              src="/images/treatment-suite.jpg"
              alt={`Treatment room at ${clinicConfig.name}`}
              fill
              sizes="(max-width: 1280px) 100vw, 1260px"
              className="object-cover"
            />
          </div>
        </Container>
      </Section>

      {/* Services bento */}
      <Section tone="white" labelledBy="services-heading">
        <Container>
          <SectionTitle id="services-heading" eyebrow="Services" title="Care for every stage of your smile." />
          <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {lead && <ServiceCard service={lead} featured className="md:col-span-2" />}
            {rest.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
            <li className="lg:col-span-2">
              <Link
                href="/services"
                className="group flex h-full min-h-[180px] items-end justify-between gap-6 rounded-[1.75rem] bg-secondary p-7"
              >
                <span className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">View all services</span>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-secondary transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
                </span>
              </Link>
            </li>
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
      <div className="px-2 sm:px-3">
        <section aria-labelledby="why-heading" className="rounded-[2rem] bg-primary py-16 text-white sm:rounded-[2.5rem] sm:py-24">
          <Container>
            <SectionTitle id="why-heading" eyebrow="Why patients choose us" title="Three simple promises." light />
            <div className="mt-14 grid gap-3 md:grid-cols-3">
              {principles.map((p, i) => (
                <div key={p.title} className="rounded-[1.75rem] border border-white/10 p-7">
                  <p
                    aria-hidden="true"
                    className="font-heading text-7xl font-bold leading-none text-transparent [-webkit-text-stroke:2px_#B9F26B]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-8 font-heading text-2xl font-bold !text-white">{p.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-white/70">{p.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </div>

      {verifiedQuotes.length > 0 && (
        <Section tone="soft">
          <Container>
            <figure className="rounded-[2rem] bg-secondary p-8 sm:p-14">
              <blockquote className="font-heading text-3xl font-bold leading-tight text-primary sm:text-5xl">
                &ldquo;{verifiedQuotes[0].quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 font-heading font-bold text-primary/75">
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
          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {[
              {
                title: "New patients",
                text: "Your first visit is unhurried: a conversation, digital images, a gentle exam and a clear plan.",
                href: "/new-patients",
                cta: "What to expect",
                cls: "bg-white border border-surface-sand hover:border-primary",
              },
              {
                title: "Insurance & payment",
                text: "We'll help you understand your benefits and offer options if you don't have coverage.",
                href: "/insurance-financing",
                cta: "Coverage & payment options",
                cls: "bg-surface-sandLight hover:bg-secondary-light",
              },
            ].map((c) => (
              <Link key={c.href} href={c.href} className={`group flex min-h-[280px] flex-col rounded-[1.75rem] p-8 transition-colors sm:p-10 ${c.cls}`}>
                <h3 className="font-heading text-3xl font-bold sm:text-4xl">{c.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-charcoal-muted">{c.text}</p>
                <span className="mt-auto flex items-center justify-between pt-8 font-heading font-bold text-primary">
                  {c.cta}
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-secondary transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="white" labelledBy="faq-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="space-y-6 lg:sticky lg:top-28">
                <SectionTitle id="faq-heading" eyebrow="FAQ" title="Questions, answered." />
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-2 font-heading text-lg font-bold text-primary underline decoration-secondary decoration-4 underline-offset-4"
                >
                  More questions <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <FAQAccordion faqs={generalFaqs.slice(0, 4)} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Visit */}
      <Section tone="soft" labelledBy="visit-heading" className="!pb-0">
        <Container>
          <Eyebrow>Visit</Eyebrow>
          <h2 id="visit-heading" className="mt-5 font-heading text-4xl font-bold leading-[1.02] sm:text-6xl">
            Find us in the heart of town.
          </h2>
          <div className="mt-12">
            <VisitInfo />
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation="home_bottom" />
    </>
  );
}
