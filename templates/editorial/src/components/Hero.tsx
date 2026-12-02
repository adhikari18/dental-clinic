import Image from "next/image";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden bg-primary-dark"
    >
      <Image
        src="/images/clinic-hero.jpg"
        alt={`Welcoming reception area at ${clinicConfig.name} in ${clinicConfig.cityState}`}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-dark/90 via-primary-dark/55 to-primary-dark/10 sm:bg-gradient-to-r sm:from-primary-dark/85 sm:via-primary-dark/45 sm:to-transparent"
      />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
        <div className="max-w-2xl">
          <p className="mb-5 text-sm font-medium tracking-wide text-secondary-light">
            Family &amp; cosmetic dentistry · {clinicConfig.cityState}
          </p>
          <h1
            id="hero-heading"
            className="font-heading text-[2.6rem] font-semibold leading-[1.05] !text-white sm:text-7xl"
          >
            Exceptional Dentistry. Genuine Care. Beautiful Smiles.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-surface-sand sm:text-xl">
            Personalized dental care in a comfortable, modern environment — from
            routine cleanings to complete smile transformations.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/book-appointment" variant="light" size="lg" uiLocation="hero_primary">
              Book an Appointment
            </CTAButton>
            <CTAButton href="/services" variant="ghost-light" size="lg" uiLocation="hero_secondary">
              Explore Our Services
            </CTAButton>
          </div>
          <p className="mt-8 text-sm text-surface-sand">
            Or call{" "}
            <a href={clinicConfig.contact.phoneHref} className="font-medium text-white underline underline-offset-4">
              {clinicConfig.contact.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
