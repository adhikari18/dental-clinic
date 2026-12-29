import { clinicContact } from "@/content/patientTools";
import { CTAButton } from "@/components/CTAButton";
import { Container, Section } from "@/components/ui";
import { pt } from "../patientToolsTheme";

export function DecisionCTA() {
  return (
    <Section tone="sand" className={`pt-no-print ${pt.section}`}>
      <Container narrow>
        <h2 className={pt.h2}>Still deciding which option is right for you?</h2>
        <p className="mt-3 text-lg leading-relaxed text-charcoal-muted">
          Only an exam can tell you which treatments suit your teeth. Bring your questions, and we&apos;ll go through them together.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <CTAButton href="/book-appointment" size="lg" uiLocation="compare_treatments">
            Book a consultation
          </CTAButton>
          <CTAButton href={clinicContact.phoneHref} variant="outline" size="lg" eventName="call_click" uiLocation="compare_treatments">
            {clinicContact.phoneDisplay}
          </CTAButton>
        </div>
      </Container>
    </Section>
  );
}
