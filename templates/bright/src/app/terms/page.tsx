import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: `Terms of Use & Medical Disclaimer | ${clinicConfig.name}`,
  description: `Review the website terms of use and educational dental disclaimer for ${clinicConfig.name} in ${clinicConfig.cityState}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs items={[{ name: "Terms of Use", path: "/terms" }]} />
      <h1 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
        Terms of Use & Clinical Educational Disclaimer
      </h1>
      <div className="rounded-2xl border border-surface-sand bg-surface-white p-8 shadow-card space-y-6 text-sm leading-relaxed text-charcoal sm:text-base">
        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            1. Educational Content Is Not Individual Medical Advice
          </h2>
          <p>
            All articles, service descriptions, FAQs, and case studies published
            on the {clinicConfig.name} website are provided for general patient
            education only. Reading information on this website or submitting an
            online appointment inquiry does not establish a dentist-patient
            relationship and does not substitute for an in-person diagnostic
            examination by a licensed dentist.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            2. Medical & Dental Emergencies
          </h2>
          <p>
            If you are experiencing a life-threatening medical emergency, facial
            swelling that impairs breathing or swallowing, or severe trauma,
            call 911 or proceed immediately to the nearest hospital emergency
            room.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            3. Intellectual Property
          </h2>
          <p>
            All copy, custom photography, design systems, and brand assets on
            this website are the property of {clinicConfig.legalName} unless
            otherwise noted.
          </p>
        </section>
      </div>
    </div>
  );
}

