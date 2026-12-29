import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, generalFaqs } from "@/content/clinicConfig";
import { generalToolLinks } from "@/content/patientTools";
import { allOfferedServices } from "@/content/services";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTASection } from "@/components/FinalCTASection";
import { ToolLinks } from "@/components/patient-tools/ToolLinks";
import { pt } from "@/components/patientToolsTheme";
import { Container, Section, PageHeader } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Dental FAQ | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Answers about first visits, insurance, comfort, emergencies and treatments at ${clinicConfig.name} in ${clinicConfig.cityState}.`,
  path: "/faq",
});

export default function FAQPage() {
  const serviceFaqs = allOfferedServices.slice(0, 6).map((s) => s.faqs[0]);
  return (
    <>
      <PageHeader
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Can't find your answer? Call us — we're happy to help."
      />
      <Section tone="soft">
        <Container narrow>
          <FAQAccordion faqs={[...generalFaqs, ...serviceFaqs]} />
          {generalToolLinks.length > 0 && (
            <div className="mt-16">
              <h2 className={`mb-6 ${pt.h2}`}>Explore it yourself</h2>
              <ToolLinks links={generalToolLinks} />
            </div>
          )}
        </Container>
      </Section>
      <FinalCTASection uiLocation="faq_bottom" />
    </>
  );
}
