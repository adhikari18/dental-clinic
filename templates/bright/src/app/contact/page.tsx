import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { VisitInfo } from "@/components/ContactInformation";
import { LocationMap } from "@/components/LocationMap";
import { Container, Section, PageHeader } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Contact & Location | Dentist Near ${clinicConfig.neighborhood}, ${clinicConfig.cityState}`,
  description: `Visit ${clinicConfig.name} at ${clinicConfig.address.fullFormatted}. Hours, parking, directions and phone ${clinicConfig.contact.phoneDisplay}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact"
        title="Visit or get in touch."
        intro={`Serving ${clinicConfig.city} and nearby neighborhoods including ${clinicConfig.nearbyNeighborhoods.slice(0, 3).join(", ")}.`}
      />
      <Section tone="soft">
        <Container>
          <VisitInfo />
        </Container>
      </Section>
      <Section tone="white" className="!py-16">
        <Container>
          <LocationMap />
        </Container>
      </Section>
    </>
  );
}
