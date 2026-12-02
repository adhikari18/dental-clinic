import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { serviceCategories, getServicesByCategory, allOfferedServices } from "@/content/services";
import { ServiceCard } from "@/components/ServiceCard";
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
        eyebrow="Treatments"
        title={`Dental services in ${clinicConfig.cityState}`}
        intro="Preventive, restorative and cosmetic care in one practice. Choose a treatment to learn what to expect."
      />
      {serviceCategories.map((cat, i) => (
        <Section key={cat.slug} tone={i % 2 === 0 ? "soft" : "white"} id={cat.slug} labelledBy={`h-${cat.slug}`}>
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="font-heading text-5xl italic text-secondary">{String(i + 1).padStart(2, "0")}</p>
                <div className="mt-4">
                  <SectionTitle id={`h-${cat.slug}`} title={cat.title} intro={cat.description} />
                </div>
              </div>
              <ul className="border-t border-surface-sand lg:col-span-8">
                {getServicesByCategory(cat.slug).map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </ul>
            </div>
          </Container>
        </Section>
      ))}
      <Section tone="sand" className="!py-16">
        <Container narrow>
          <p className="text-center font-heading text-xl text-charcoal">
            Not sure what you need?{" "}
            <Link href="/book-appointment" className="text-primary underline decoration-secondary underline-offset-4">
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
