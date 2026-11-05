import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { CTAButton } from "@/components/CTAButton";
import { FinalCTASection } from "@/components/FinalCTASection";
import { PageHeader, Section, Container, PlainList } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Patient Forms | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `How to complete your new patient registration and health history forms before visiting ${clinicConfig.name}.`,
  path: "/patient-forms",
});

export default function PatientFormsPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "New Patients", path: "/new-patients" },
          { name: "Patient Forms", path: "/patient-forms" },
        ]}
        eyebrow="Patient forms"
        title="Save time before your visit."
        intro="Registration and health history forms are shared securely once your appointment is confirmed, so you don't have to fill out paperwork in the waiting room."
      />
      <Section tone="soft">
        <Container narrow>
          <h2 className="font-heading text-2xl font-semibold">Forms you&apos;ll complete</h2>
          <div className="mt-6">
            <PlainList
              items={[
                "New patient registration and contact details",
                "Medical and dental health history",
                "Insurance information",
                "Notice of Privacy Practices acknowledgement",
              ]}
            />
          </div>
          <p className="mt-8 text-base leading-relaxed text-charcoal-muted">
            Prefer paper, or need a link resent? Call us at{" "}
            <a href={clinicConfig.contact.phoneHref} className="font-medium text-primary underline underline-offset-4">
              {clinicConfig.contact.phoneDisplay}
            </a>
            .
          </p>
          <div className="mt-10">
            <CTAButton href="/book-appointment" size="lg" uiLocation="forms_book">
              Book Appointment
            </CTAButton>
          </div>
        </Container>
      </Section>
      <FinalCTASection uiLocation="forms_bottom" />
    </>
  );
}
