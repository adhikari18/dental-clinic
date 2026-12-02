import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";
import { Ornament } from "./ui";

export function FinalCTASection({ uiLocation = "final_cta" }: { uiLocation?: string }) {
  return (
    <section aria-labelledby="final-cta-heading" className="border-t border-surface-sand bg-surface-sandLight py-24 text-center sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <Ornament className="justify-center" />
        <h2 id="final-cta-heading" className="mt-8 font-heading text-4xl leading-tight sm:text-6xl">
          Your Healthiest Smile <em>Starts Here.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-charcoal-muted">
          Routine care, a cosmetic consultation, or something urgent — we&apos;ll make it simple.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CTAButton href="/book-appointment" size="lg" uiLocation={uiLocation}>
            Schedule Your Visit
          </CTAButton>
          <CTAButton
            href={clinicConfig.contact.phoneHref}
            variant="outline"
            size="lg"
            eventName="call_click"
            uiLocation={`${uiLocation}_call`}
          >
            {clinicConfig.contact.phoneDisplay}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
