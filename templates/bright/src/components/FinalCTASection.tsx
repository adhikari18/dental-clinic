import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "./CTAButton";

export function FinalCTASection({ uiLocation = "final_cta" }: { uiLocation?: string }) {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-surface-soft px-5 pb-24 pt-8 sm:px-8 sm:pb-32">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary px-6 py-16 text-center text-white sm:px-12 sm:py-20">
        <div aria-hidden="true" className="blob absolute -left-16 -top-16 -z-10 h-56 w-56 bg-primary-light" />
        <div aria-hidden="true" className="blob-alt absolute -bottom-20 -right-10 -z-10 h-64 w-64 bg-secondary/90" />
        <h2
          id="final-cta-heading"
          className="mx-auto max-w-3xl font-heading text-4xl font-extrabold leading-tight !text-white sm:text-6xl"
        >
          Your Healthiest Smile Starts Here.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
          Routine care, a cosmetic consultation, or something urgent — we&apos;ll make it simple.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CTAButton href="/book-appointment" variant="sunny" size="lg" uiLocation={uiLocation}>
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
