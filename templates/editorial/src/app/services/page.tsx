import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { serviceCategories, getServicesByCategory, allOfferedServices } from "@/content/services";
import { ServiceRow } from "@/components/ServiceCard";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Container, Section, PageHeader, SectionTitle } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Dental Services in ${clinicConfig.cityState} | Preventive, Restorative & Cosmetic`,
  description: `Explore ${allOfferedServices.length} dental services at ${clinicConfig.name} in ${clinicConfig.cityState}: cleanings, crowns, implants, veneers, clear aligners and emergency care.`,
  path: "/services",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title={`Dental services in ${clinicConfig.cityState}`}
        intro="Preventive, restorative and cosmetic care in one practice. Choose a treatment to learn what to expect."
      />
      {serviceCategories.map((cat, i) => (
        <Section key={cat.slug} tone={i % 2 === 0 ? "soft" : "white"} id={cat.slug} labelledBy={`h-${cat.slug}`}>
          <Container>
            <SectionTitle id={`h-${cat.slug}`} title={cat.title} intro={cat.description} />
            <ul className="mt-12">
              {getServicesByCategory(cat.slug).map((s) => (
                <ServiceRow key={s.slug} service={s} />
              ))}
            </ul>
          </Container>
        </Section>
      ))}
      <Section tone="sand" className="!py-16">
        <Container narrow>
          <p className="text-center text-lg text-charcoal">
            Not sure what you need?{" "}
            <Link href="/book-appointment" className="font-medium text-primary underline underline-offset-4">
              Book an exam
            </Link>{" "}
            and we&apos;ll walk through your options together.
          </p>
        </Container>
      </Section>
      <FinalCTASection uiLocation="services_bottom" />
    </>
  );
}
