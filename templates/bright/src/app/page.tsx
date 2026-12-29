import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, UserPlus, Siren, Wallet, ArrowRight, Baby, Smile, HeartHandshake } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, dentists, testimonials, generalFaqs } from "@/content/clinicConfig";
import { toolCards } from "@/content/patientTools";
import { featuredHomeServices, getRelatedServices, getServiceBySlug } from "@/content/services";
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

const quickActions = [
  { href: "/book-appointment", label: "Book a visit", text: "Request a time that suits you.", Icon: CalendarCheck, tone: "bg-secondary-subtle text-secondary-dark" },
  { href: "/new-patients", label: "New patients", text: "What to expect on day one.", Icon: UserPlus, tone: "bg-sky-subtle text-primary" },
  { href: getServiceBySlug("emergency-dentistry") ? "/services/emergency-dentistry" : "/contact", label: "Tooth pain?", text: "Same-day emergency care.", Icon: Siren, tone: "bg-coral-subtle text-coral-dark" },
  { href: "/insurance-financing", label: "Insurance", text: "Plans, membership & payment.", Icon: Wallet, tone: "bg-mint-subtle text-mint-dark" },
];

const ageGroups = [
  {
    title: "Little smiles",
    text: "Gentle, playful first visits that build healthy habits — and zero fear — from the very first tooth.",
    Icon: Baby,
    tone: "bg-secondary-subtle",
    iconTone: "bg-secondary text-primary-dark",
    slugs: ["pediatric-dentistry", "dental-exams-and-cleanings"],
  },
  {
    title: "Teens & adults",
    text: "Checkups that fit busy schedules, clear aligners, whitening and natural-looking repairs.",
    Icon: Smile,
    tone: "bg-sky-subtle",
    iconTone: "bg-primary text-white",
    slugs: ["invisalign-clear-aligners", "teeth-whitening", "dental-crowns"],
  },
  {
    title: "Seniors",
    text: "Comfortable care for long-lasting teeth: implants, gum health and secure, confident chewing.",
    Icon: HeartHandshake,
    tone: "bg-mint-subtle",
    iconTone: "bg-mint text-white",
    slugs: ["dental-implants", "gum-disease-treatment", "dental-bridges"],
  },
];

const principles = [
  { title: "Conservative by default", text: "We protect healthy tooth structure and recommend only what you need.", tone: "bg-sky-subtle", num: "bg-primary text-white" },
  { title: "You see what we see", text: "Chairside photos and digital images, explained in plain language.", tone: "bg-secondary-subtle", num: "bg-secondary text-primary-dark" },
  { title: "Clear costs up front", text: "A written estimate before any treatment, including insurance.", tone: "bg-mint-subtle", num: "bg-mint text-white" },
];

const firstVisit = ["Welcome & a quick tour", "A conversation about your goals", "Digital images & a gentle exam", "A clear plan & written estimate"];

export default function HomePage() {
  const verifiedQuotes = testimonials.filter((t) => t.consentConfirmed);

  return (
    <>
      <Hero />

      {/* Quick actions */}
      <section aria-label="Quick actions" className="relative z-10 -mt-14 bg-transparent">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map(({ href, label, text, Icon, tone }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-center gap-4 rounded-3xl bg-white p-5 shadow-editorial transition-transform hover:-translate-y-1"
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-heading text-lg font-extrabold text-primary-dark">{label}</span>
                    <span className="block text-sm text-charcoal-muted">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Patient tools */}
      {toolCards.length > 0 && (
        <Section tone="soft" labelledBy="tools-heading" className="!pb-0">
          <Container>
            <SectionTitle id="tools-heading" eyebrow="Patient tools" title="How can we help you today?" center />
            <div className="mt-12">
              <ToolShowcase tools={toolCards} />
            </div>
          </Container>
        </Section>
      )}

      {/* Introduction */}
      <Section tone="soft" labelledBy="intro-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-surface-sand shadow-editorial">
                <Image
                  src="/images/treatment-suite.jpg"
                  alt={`Treatment room at ${clinicConfig.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <div aria-hidden="true" className="blob absolute -bottom-6 -right-3 -z-10 sm:-right-6 h-32 w-32 bg-secondary" />
            </div>
            <div className="order-1 space-y-5 lg:order-2">
              <h2 id="intro-heading" className="font-heading text-3xl font-extrabold leading-tight sm:text-5xl">
                Dental care that feels calm, clear and unhurried.
              </h2>
              <p className="text-lg leading-relaxed text-charcoal-muted">
                {clinicConfig.name} is a family and cosmetic practice in {clinicConfig.cityState}. We take the time to
                listen, explain your options, and plan care around you.
              </p>
              <p className="text-lg leading-relaxed text-charcoal-muted">
                Whether you&apos;re due for a cleaning, worried about a toothache, or thinking about changing your
                smile, you&apos;re in good hands.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Care for every age */}
      <Section tone="white" labelledBy="ages-heading">
        <Container>
          <SectionTitle
            id="ages-heading"
            eyebrow="For the whole family"
            title="Care for every age and stage."
            intro="One friendly practice for the whole family — from a first tooth to a full, confident smile later in life."
            center
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ageGroups.map(({ title, text, Icon, tone, iconTone, slugs }) => {
              const services = getRelatedServices(slugs);
              return (
                <div key={title} className={`flex flex-col rounded-[2rem] p-8 ${tone}`}>
                  <span className={`flex h-14 w-14 items-center justify-center rounded-full ${iconTone}`}>
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-extrabold">{title}</h3>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-charcoal-muted">{text}</p>
                  {services.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="inline-block rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-primary hover:underline"
                          >
                            {s.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section tone="soft" labelledBy="services-heading">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle id="services-heading" eyebrow="Services" title="Care for every stage of your smile." />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-heading font-extrabold text-primary hover:underline"
            >
              View all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredHomeServices.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </ul>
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
          <SectionTitle id="why-heading" eyebrow="Why patients choose us" title="Three simple promises." center />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} className={`rounded-[2rem] p-8 ${p.tone}`}>
                <span className={`flex h-12 w-12 items-center justify-center rounded-full font-heading text-lg font-extrabold ${p.num}`}>
                  {i + 1}
                </span>
                <h3 className="mt-5 font-heading text-2xl font-extrabold">{p.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {verifiedQuotes.length > 0 && (
        <Section tone="white">
          <Container narrow>
            <figure className="rounded-[2rem] bg-sky-subtle p-10 text-center">
              <blockquote className="font-heading text-2xl font-bold leading-snug text-primary-dark sm:text-3xl">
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
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-card sm:p-10">
              <h3 className="font-heading text-2xl font-extrabold">New patients</h3>
              <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                Your first visit is unhurried: a conversation, digital images, a gentle exam and a clear plan.
              </p>
              <ol className="mt-6 space-y-3">
                {firstVisit.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-subtle font-heading text-sm font-extrabold text-primary">
                      {i + 1}
                    </span>
                    <span className="font-semibold">{step}</span>
                  </li>
                ))}
              </ol>
              <CTAButton href="/new-patients" variant="outline" className="mt-8" uiLocation="home_new_patients">
                What to expect
              </CTAButton>
            </div>
            <div className="flex flex-col rounded-[2rem] bg-secondary-subtle p-8 sm:p-10">
              <h3 className="font-heading text-2xl font-extrabold">Insurance &amp; payment</h3>
              <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                We&apos;ll help you understand your benefits and offer options if you don&apos;t have coverage.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {clinicConfig.insuranceAndFinancing.ppoProviders.slice(0, 6).map((p) => (
                  <li key={p} className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-charcoal">
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <CTAButton href="/insurance-financing" variant="primary" uiLocation="home_insurance">
                  Coverage &amp; payment options
                </CTAButton>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="white" labelledBy="faq-heading">
        <Container narrow>
          <SectionTitle id="faq-heading" eyebrow="FAQ" title="Questions, answered." center />
          <div className="mt-12">
            <FAQAccordion faqs={generalFaqs.slice(0, 4)} />
          </div>
          <p className="mt-8 text-center">
            <Link href="/faq" className="font-heading font-extrabold text-primary underline underline-offset-4">
              More questions
            </Link>
          </p>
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
