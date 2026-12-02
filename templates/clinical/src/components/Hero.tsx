import Image from "next/image";
import { Clock, Phone } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";
import { PlainList } from "./ui";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-secondary-subtle via-white to-surface-soft"
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-28 pt-12 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:pb-36 lg:pt-16">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-secondary-light bg-white px-3 py-1.5 text-sm font-medium text-secondary-dark">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
            Family &amp; cosmetic dentistry · {clinicConfig.cityState}
          </p>
          <h1
            id="hero-heading"
            className="mt-6 font-heading text-[2.5rem] font-extrabold leading-[1.08] text-primary sm:text-6xl"
          >
            Exceptional Dentistry. Genuine Care. <span className="text-secondary-dark">Beautiful Smiles.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal-muted sm:text-xl">
            Personalized dental care in a comfortable, modern environment — from routine cleanings to complete
            smile transformations.
          </p>
          <div className="mt-7 max-w-xl">
            <PlainList items={clinicConfig.trustIndicators.slice(1, 4).map((t) => t.detail)} />
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/book-appointment" size="lg" uiLocation="hero_primary">
              Book an Appointment
            </CTAButton>
            <CTAButton href="/services" variant="outline" size="lg" uiLocation="hero_secondary">
              Explore Our Services
            </CTAButton>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-sand shadow-editorial">
            <Image
              src="/images/clinic-hero.jpg"
              alt={`Welcoming reception area at ${clinicConfig.name} in ${clinicConfig.cityState}`}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 left-4 right-4 rounded-xl border border-surface-sand bg-white p-5 shadow-editorial sm:left-auto sm:right-6 sm:w-80">
            <p className="flex items-center gap-2 font-heading text-sm font-bold text-primary">
              <Clock className="h-4 w-4 text-secondary-dark" aria-hidden="true" /> Office hours
            </p>
            <dl className="mt-3 space-y-1.5 text-sm">
              {clinicConfig.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-3">
                  <dt className="text-charcoal-muted">{h.days}</dt>
                  <dd className="text-right font-medium text-charcoal">{h.isClosed ? "Closed" : h.hours}</dd>
                </div>
              ))}
            </dl>
            <a
              href={clinicConfig.contact.phoneHref}
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-secondary-subtle py-2.5 font-heading text-sm font-bold text-primary hover:bg-secondary-light"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> {clinicConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
