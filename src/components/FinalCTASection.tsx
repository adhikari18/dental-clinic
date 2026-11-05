import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

export function FinalCTASection({
  uiLocation = "final_cta",
}: {
  uiLocation?: string;
}) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-primary py-24 text-center text-white sm:py-32"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2
          id="final-cta-heading"
          className="font-heading text-4xl font-semibold leading-tight !text-white sm:text-6xl"
        >
          Your Healthiest Smile Starts Here.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-surface-sand">
          Routine care, a cosmetic consultation, or something urgent — we&apos;ll
          make it simple.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
            {clinicConfig.contact.phoneDisplay}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
