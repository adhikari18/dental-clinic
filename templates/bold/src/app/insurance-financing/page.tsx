import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Container, Section, PageHeader, SectionTitle, PlainList } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Dental Insurance & Payment Options | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Dental insurance, membership and payment options at ${clinicConfig.name} in ${clinicConfig.cityState}.`,
  path: "/insurance-financing",
});

export default function InsurancePage() {
  const { insuranceAndFinancing: f } = clinicConfig;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Insurance & Financing", path: "/insurance-financing" }]}
        eyebrow="Insurance & payment"
        title="Clear costs, no surprises."
        intro="Before treatment, we review your benefits and give you a written estimate."
      />

      <Section tone="soft" labelledBy="ins-heading">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionTitle id="ins-heading" title="Insurance we work with." />
              <p className="mt-6 text-[15px] leading-relaxed text-charcoal-muted">{f.verificationNote}</p>
            </div>
            <ul className="grid gap-x-10 gap-y-4 text-lg md:col-span-7 sm:grid-cols-2">
              {f.ppoProviders.map((p) => (
                <li key={p} className="border-b border-surface-sand pb-4 text-primary">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="membership-plan" labelledBy="mem-heading">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionTitle id="mem-heading" eyebrow="No insurance?" title={f.membershipPlan.name} />
            </div>
            <div className="space-y-8 md:col-span-7">
              <PlainList items={f.membershipPlan.benefits} />
              <dl className="grid gap-6 border-t border-surface-sand pt-8 sm:grid-cols-3">
                {[
                  ["Adult", f.membershipPlan.adultAnnualFee],
                  ["Child", f.membershipPlan.childAnnualFee],
                  ["Periodontal", f.membershipPlan.perioAnnualFee],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-charcoal-muted">{k}</dt>
                    <dd className="font-heading text-2xl text-primary">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-charcoal-muted">
                Sample pricing — confirm in <code>src/content/clinicConfig.ts</code> before launch.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="pay-heading">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionTitle id="pay-heading" title="Ways to pay." />
            </div>
            <div className="md:col-span-7">
              <PlainList items={f.paymentMethods} />
            </div>
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation="insurance_bottom" />
    </>
  );
}
