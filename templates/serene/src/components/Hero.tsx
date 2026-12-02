import Image from "next/image";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[min(calc(100svh-64px),52rem)] items-end overflow-hidden bg-primary-dark sm:min-h-[min(calc(100svh-80px),52rem)] lg:min-h-[min(calc(100svh-129px),54rem)]"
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
        className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-dark/95 via-primary-dark/65 to-primary-dark/30"
      />
      <div className="mx-auto w-full max-w-4xl px-6 pb-16 pt-40 text-center sm:px-10 sm:pb-24">
        <p className="text-[13px] uppercase tracking-[0.32em] text-secondary-light">
          Family &amp; cosmetic dentistry · {clinicConfig.cityState}
        </p>
        <h1
          id="hero-heading"
          className="mt-6 font-heading text-[2.7rem] leading-[1.05] !text-white sm:text-7xl"
        >
          Exceptional Dentistry. Genuine Care. <em className="text-secondary-light">Beautiful Smiles.</em>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
          Personalized dental care in a comfortable, modern environment — from routine cleanings to complete smile
          transformations.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <CTAButton href="/book-appointment" variant="brass" size="lg" uiLocation="hero_primary">
            Book an Appointment
          </CTAButton>
          <CTAButton href="/services" variant="ghost-light" size="lg" uiLocation="hero_secondary">
            Explore Treatments
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
