import { Phone } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

export function FinalCTASection({ uiLocation = "final_cta" }: { uiLocation?: string }) {
  return (
    <section aria-labelledby="final-cta-heading" className="relative isolate overflow-hidden bg-primary py-16 text-white sm:py-20">
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-secondary/25 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="final-cta-heading" className="font-heading text-3xl font-extrabold leading-tight !text-white sm:text-5xl">
            Your Healthiest Smile Starts Here.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Routine care, a cosmetic consultation, or something urgent — we&apos;ll make it simple.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <CTAButton href="/book-appointment" variant="light" size="lg" uiLocation={uiLocation}>
            Schedule Your Visit
          </CTAButton>
          <CTAButton
            href={clinicConfig.contact.phoneHref}
            variant="ghost-light"
            size="lg"
            eventName="call_click"
            uiLocation={`${uiLocation}_call`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {clinicConfig.contact.phoneDisplay}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
