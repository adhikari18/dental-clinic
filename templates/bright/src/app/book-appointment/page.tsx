import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { AppointmentForm } from "@/components/AppointmentForm";
import { Container, Section, PageHeader } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Book a Dental Appointment | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Request an appointment at ${clinicConfig.name} in ${clinicConfig.cityState}. Cleanings, consultations and same-day emergency care.`,
  path: "/book-appointment",
});

export default function BookAppointmentPage() {
  const scheduler = clinicConfig.urls.externalSchedulerUrl;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Book Appointment", path: "/book-appointment" }]}
        eyebrow="Book"
        title="Request your visit."
        intro="Tell us when works for you and we'll confirm your appointment. We never show availability we haven't confirmed."
      />
      <Section tone="soft" className="!pt-8">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {scheduler && (
                <a
                  href={scheduler}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-8 inline-block font-medium text-primary underline underline-offset-4"
                >
                  Prefer to pick a live time? Open our online scheduler
                </a>
              )}
              <AppointmentForm uiLocation="book_page" />
            </div>
            <aside className="space-y-8 lg:col-span-5">
              <div>
                <h2 className="font-heading text-2xl font-semibold">Dental emergency?</h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  Severe pain, swelling or a broken tooth — please call rather than wait for a reply.
                </p>
                <a
                  href={clinicConfig.contact.phoneHref}
                  className="mt-3 inline-block font-heading text-2xl text-primary underline underline-offset-4"
                >
                  {clinicConfig.contact.phoneDisplay}
                </a>
              </div>
              <div>
                <h2 className="font-heading text-xl font-semibold">What happens next</h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  We&apos;ll contact you during office hours to confirm a time and share your forms.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
