import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: `Privacy Policy & Patient Data Safeguards | ${clinicConfig.name}`,
  description: `Learn how ${clinicConfig.name} in ${clinicConfig.cityState} protects your website privacy and patient information.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs
        items={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
      />
      <h1 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
        Website Privacy Policy & Patient Confidentiality
      </h1>
      <div className="rounded-2xl border border-surface-sand bg-surface-white p-8 shadow-card space-y-6 text-sm leading-relaxed text-charcoal sm:text-base">
        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            1. Commitment to Patient Privacy
          </h2>
          <p>
            {clinicConfig.legalName} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;) respects your privacy and is committed to
            safeguarding information shared on our website. Clinical medical
            records and Protected Health Information (PHI) are governed by our
            separate HIPAA Notice of Privacy Practices provided during patient
            registration.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            2. Information Collected via Appointment Request Forms
          </h2>
          <p>
            Our website appointment request form collects only your name, phone
            number, email address (optional), and preferred date and time. It
            does not ask why you want to be seen. Please do not submit any
            Protected Health Information (PHI) through this website, including
            symptoms, conditions, treatments, medications or insurance details.
          </p>
          <p>
            The form is handled by Formspark, which emails your request to us
            and keeps a copy. See the{" "}
            <a href="https://formspark.io/legal/privacy-policy" className="underline">Formspark Privacy Policy</a>.
            {clinicConfig.turnstileSiteKey && (
              <>
                {" "}Cloudflare Turnstile checks for automated spam. It receives technical information,
                such as your IP address and browser details, but not what you type in the form. See
                the{" "}
                <a href="https://www.cloudflare.com/turnstile-privacy-policy/" className="underline">
                  Cloudflare Turnstile Privacy Addendum
                </a>.
              </>
            )}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            3. Privacy-Safe Analytics & Cookies
          </h2>
          <p>
            When analytics are enabled, we utilize IP anonymization and strict
            payload filtering so that personal identifiers (names, phone
            numbers, email addresses, or clinical inquiries) are never
            transmitted to analytics or advertising platforms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            4. Contact Our Privacy Officer
          </h2>
          <p>
            For questions regarding this Privacy Policy or our HIPAA Notice of
            Privacy Practices, contact {clinicConfig.name} at{" "}
            {clinicConfig.address.fullFormatted} or call{" "}
            {clinicConfig.contact.phoneDisplay}.
          </p>
        </section>
      </div>
    </div>
  );
}

