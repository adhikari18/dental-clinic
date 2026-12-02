import Image from "next/image";
import { Clock, Phone, Smile, Check } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

const highlights = ["Kids, adults & seniors", "Same-day emergency care", "Clear, upfront estimates"];

export function Hero() {
  const weekday = clinicConfig.hours[0];
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-sky-subtle">
      <div aria-hidden="true" className="blob absolute -left-32 top-10 -z-10 h-72 w-72 bg-secondary-light/60" />
      <div aria-hidden="true" className="blob-alt absolute -right-20 bottom-0 -z-10 h-96 w-96 bg-white/70" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-12 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-32 lg:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm">
            <Smile className="h-4 w-4 text-coral" aria-hidden="true" />
            Family &amp; cosmetic dentistry · {clinicConfig.cityState}
          </p>
          <h1
            id="hero-heading"
            className="mt-6 font-heading text-[2.6rem] font-extrabold leading-[1.08] text-primary-dark sm:text-6xl"
          >
            Exceptional Dentistry. Genuine Care.{" "}
            <span className="relative whitespace-nowrap text-primary">
              Beautiful Smiles.
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full fill-secondary"
              >
                <path d="M2 9c60-6 140-9 296-4l-2 5C150 6 70 8 4 12z" />
              </svg>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal-muted sm:text-xl">
            Personalized dental care in a comfortable, modern environment — from routine cleanings to
            complete smile transformations.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-sm font-semibold text-charcoal"
              >
                <Check className="h-4 w-4 text-mint-dark" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/book-appointment" variant="sunny" size="lg" uiLocation="hero_primary">
              Book an Appointment
            </CTAButton>
            <CTAButton href="/services" variant="outline" size="lg" uiLocation="hero_secondary">
              Explore Our Services
            </CTAButton>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="blob relative aspect-[1/1] overflow-hidden border-8 border-white bg-surface-sand shadow-editorial">
            <Image
              src="/images/clinic-hero.jpg"
              alt={`Welcoming reception area at ${clinicConfig.name} in ${clinicConfig.cityState}`}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="absolute -left-2 bottom-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-pop sm:-left-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-subtle text-mint-dark">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="text-sm">
              <p className="font-heading font-extrabold text-primary-dark">{weekday.days}</p>
              <p className="text-charcoal-muted">{weekday.hours}</p>
            </div>
          </div>
          <a
            href={clinicConfig.contact.phoneHref}
            className="absolute -right-1 top-8 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-pop hover:bg-secondary-subtle sm:-right-4"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-coral-subtle text-coral-dark">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm">
              <span className="block font-heading font-extrabold text-primary-dark">Call us</span>
              <span className="text-charcoal-muted">{clinicConfig.contact.phoneDisplay}</span>
            </span>
          </a>
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[50px] w-full fill-surface-soft"
      >
        <path d="M0 60V30c120-20 240-30 360-24s240 28 360 30 240-16 360-24 240 0 360 18v30z" />
      </svg>
    </section>
  );
}
