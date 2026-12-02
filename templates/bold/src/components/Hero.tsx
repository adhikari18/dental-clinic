import Image from "next/image";
import { Clock, Phone, ArrowUpRight } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

/** Bento-grid hero: headline tile, photo tile, hours tile, call tile. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="mx-auto grid max-w-7xl gap-2 sm:gap-3 lg:grid-cols-12 lg:grid-rows-[1fr_auto]">
        <div className="relative isolate flex flex-col justify-end overflow-hidden rounded-[2rem] bg-primary p-7 sm:p-12 lg:col-span-7 lg:row-span-2 lg:min-h-[640px]">
          <div aria-hidden="true" className="absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-secondary/25 blur-3xl" />
          <p className="w-fit rounded-md bg-secondary px-2.5 py-1 font-heading text-sm font-medium uppercase tracking-wide text-primary">
            Family &amp; cosmetic dentistry · {clinicConfig.cityState}
          </p>
          <h1
            id="hero-heading"
            className="mt-7 font-heading text-[2.8rem] font-bold leading-[0.98] !text-white sm:text-7xl xl:text-[5.4rem]"
          >
            Exceptional Dentistry. Genuine Care. <span className="text-secondary">Beautiful Smiles.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Personalized dental care in a comfortable, modern environment — from routine cleanings to complete smile
            transformations.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/book-appointment" variant="lime" size="lg" uiLocation="hero_primary">
              Book an Appointment <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </CTAButton>
            <CTAButton href="/services" variant="ghost-light" size="lg" uiLocation="hero_secondary">
              Explore Our Services
            </CTAButton>
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] bg-surface-sand lg:col-span-5">
          <Image
            src="/images/clinic-hero.jpg"
            alt={`Welcoming reception area at ${clinicConfig.name} in ${clinicConfig.cityState}`}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:col-span-5">
          <div className="rounded-[2rem] bg-secondary p-6">
            <Clock className="h-6 w-6 text-primary" aria-hidden="true" />
            <p className="mt-6 font-heading text-sm font-bold uppercase tracking-wide text-primary/70">
              {clinicConfig.hours[0].days}
            </p>
            <p className="font-heading text-xl font-bold leading-tight text-primary">{clinicConfig.hours[0].hours}</p>
          </div>
          <a
            href={clinicConfig.contact.phoneHref}
            className="group flex flex-col rounded-[2rem] border border-surface-sand bg-white p-6 transition-colors hover:border-primary"
          >
            <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
            <span className="mt-6 font-heading text-sm font-bold uppercase tracking-wide text-charcoal-subtle">
              Call us
            </span>
            <span className="font-heading text-xl font-bold leading-tight text-primary group-hover:underline">
              {clinicConfig.contact.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
