import { Phone } from "lucide-react";
import { clinicContact } from "@/content/patientTools";
import { CTAButton } from "@/components/CTAButton";
import { Container, Section } from "@/components/ui";

/**
 * Shown when a page's content isn't published. The address keeps working because people
 * may arrive from a printed card or a saved link.
 */
export function Unavailable({ message }: { message: string }) {
  const c = clinicContact;
  return (
    <Section tone="soft" className="!py-14 sm:!py-20">
      <Container narrow>
        <p className="text-xl leading-relaxed text-charcoal">{message}</p>
        <p className="mt-4 text-lg leading-relaxed text-charcoal-muted">
          If something feels wrong or you have a question, call us. After hours, call{" "}
          <a href={c.afterHoursHref} className="font-semibold text-primary underline underline-offset-4">
            {c.afterHoursDisplay}
          </a>
          . {c.afterHoursNote}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CTAButton href={c.phoneHref} size="lg" eventName="call_click" uiLocation="tool_unavailable">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call {c.phoneDisplay}
          </CTAButton>
          <CTAButton href="/contact" variant="outline" size="lg" uiLocation="tool_unavailable">
            Hours and directions
          </CTAButton>
        </div>
      </Container>
    </Section>
  );
}
