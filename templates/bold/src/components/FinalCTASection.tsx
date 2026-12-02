import { ArrowUpRight, Phone } from "lucide-react";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

export function FinalCTASection({ uiLocation = "final_cta" }: { uiLocation?: string }) {
  return (
    <section aria-labelledby="final-cta-heading" className="px-2 pb-2 pt-16 sm:px-3 sm:pb-3 sm:pt-24">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-secondary px-6 py-14 sm:rounded-[2.5rem] sm:px-12 sm:py-20">
        <h2 id="final-cta-heading" className="max-w-4xl font-heading text-5xl font-bold leading-[0.98] sm:text-7xl lg:text-8xl">
          Your Healthiest Smile Starts Here.
        </h2>
        <div className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <p className="max-w-xl text-lg text-primary/80 sm:text-xl">
            Routine care, a cosmetic consultation, or something urgent — we&apos;ll make it simple.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/book-appointment" variant="ink" size="lg" uiLocation={uiLocation}>
              Schedule Your Visit <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </CTAButton>
            <CTAButton
              href={clinicConfig.contact.phoneHref}
              variant="ink-outline"
              size="lg"
              eventName="call_click"
              uiLocation={`${uiLocation}_call`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {clinicConfig.contact.phoneDisplay}
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
