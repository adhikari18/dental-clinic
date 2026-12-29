import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { generalToolLinks } from "@/content/patientTools";
import { CTAButton } from "@/components/CTAButton";
import { ToolLinks } from "@/components/patient-tools/ToolLinks";
import { pt } from "@/components/patientToolsTheme";
import { Container, Section } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Request Received | ${clinicConfig.name}`,
  description: `Thank you for requesting an appointment at ${clinicConfig.name}.`,
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <Section tone="soft" className="min-h-[60vh]">
      <Container narrow>
        <h1 className="font-heading text-4xl font-semibold sm:text-6xl">Thank you.</h1>
        <p className="mt-6 text-xl leading-relaxed text-charcoal-muted">
          We&apos;ve received your request and will contact you during office hours to confirm your appointment.
        </p>
        <p className="mt-6 text-base text-charcoal-muted">
          Need help sooner? Call{" "}
          <a href={clinicConfig.contact.phoneHref} className="font-medium text-primary underline underline-offset-4">
            {clinicConfig.contact.phoneDisplay}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CTAButton href="/new-patients" uiLocation="thanks_new_patients" eventName="appointment_button_click">
            What to expect
          </CTAButton>
          <CTAButton href="/" variant="outline" uiLocation="thanks_home">
            Back to home
          </CTAButton>
        </div>
        {generalToolLinks.length > 0 && (
          <div className="mt-16">
            <h2 className={`mb-6 ${pt.h3}`}>While you wait</h2>
            <ToolLinks links={generalToolLinks} />
          </div>
        )}
      </Container>
    </Section>
  );
}
