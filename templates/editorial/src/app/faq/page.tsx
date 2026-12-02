import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, generalFaqs } from "@/content/clinicConfig";
import { allOfferedServices } from "@/content/services";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTASection } from "@/components/FinalCTASection";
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
        </Container>
      </Section>
      <FinalCTASection uiLocation="faq_bottom" />
    </>
  );
}
