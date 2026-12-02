import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: `Accessibility Statement (WCAG 2.2 AA) | ${clinicConfig.name}`,
  description: `${clinicConfig.name} is committed to digital and physical accessibility for all patients in ${clinicConfig.cityState}.`,
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs
        items={[{ name: "Accessibility Statement", path: "/accessibility" }]}
      />
      <h1 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
        Accessibility Statement
      </h1>
      <div className="rounded-2xl border border-surface-sand bg-surface-white p-8 shadow-card space-y-6 text-sm leading-relaxed text-charcoal sm:text-base">
        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            Digital Accessibility (WCAG 2.2 Level AA)
          </h2>
          <p>
            {clinicConfig.name} is committed to ensuring digital accessibility
            for people with disabilities. We continually improve the user
            experience for everyone and apply the relevant accessibility
            standards of the Web Content Accessibility Guidelines (WCAG) 2.2
            Level AA, including full keyboard navigation, visible focus rings,
            high-contrast typography, semantic landmarks, screen-reader labels,
            and support for <code>prefers-reduced-motion</code>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            Physical Clinic Accessibility in {clinicConfig.cityState}
          </h2>
          <p>
            Our physical practice at {clinicConfig.address.fullFormatted}{" "}
            features accessible reserved parking spaces, step-free elevator
            access, wide treatment suite doorways, and ADA-compliant restrooms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-xl font-semibold text-primary">
            Feedback & Assistance
          </h2>
          <p>
            If you encounter any accessibility barriers on our website or need
            accommodation for your upcoming dental visit, please contact us at{" "}
            <a
              href={clinicConfig.contact.phoneHref}
              className="font-semibold text-primary underline"
            >
              {clinicConfig.contact.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${clinicConfig.contact.email}`}
              className="font-semibold text-primary underline"
            >
              {clinicConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

