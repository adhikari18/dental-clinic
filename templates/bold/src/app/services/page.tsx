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
        eyebrow="Services"
        title={`Dental services in ${clinicConfig.cityState}`}
        intro="Preventive, restorative and cosmetic care in one practice. Choose a treatment to learn what to expect."
      >
        <nav aria-label="Service categories" className="flex flex-wrap gap-2 pt-2">
          {serviceCategories.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="rounded-full border-2 border-white/20 px-4 py-2 font-heading text-sm font-bold text-white hover:border-secondary hover:text-secondary"
            >
              {cat.title}
            </a>
          ))}
        </nav>
      </PageHeader>
      {serviceCategories.map((cat, i) => (
        <Section key={cat.slug} tone={i % 2 === 0 ? "soft" : "white"} id={cat.slug} labelledBy={`h-${cat.slug}`} className="scroll-mt-24">
          <Container>
            <div className="flex items-start gap-5">
              <span className="hidden rounded-xl bg-secondary px-3 py-1 font-heading text-2xl font-bold text-primary sm:block">
                {String(i + 1).padStart(2, "0")}
              </span>
              <SectionTitle id={`h-${cat.slug}`} title={cat.title} intro={cat.description} />
            </div>
            <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {getServicesByCategory(cat.slug).map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </ul>
          </Container>
        </Section>
      ))}
      <Section tone="sand" className="!py-16">
        <Container narrow>
          <p className="text-center font-heading text-xl font-bold text-primary">
            Not sure what you need?{" "}
            <Link href="/book-appointment" className="underline decoration-secondary decoration-4 underline-offset-4">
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
