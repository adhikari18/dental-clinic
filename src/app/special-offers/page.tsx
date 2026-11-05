import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, specialOffers } from "@/content/clinicConfig";
import { CTAButton } from "@/components/CTAButton";
import { Container, Section, PageHeader, PlainList } from "@/components/ui";

const active = specialOffers.filter((o) => o.isVerifiedActive);

export const metadata = createPageMetadata({
  title: `Special Offers | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Current offers at ${clinicConfig.name} in ${clinicConfig.cityState}.`,
  path: "/special-offers",
  noIndex: active.length === 0,
});

export default function SpecialOffersPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Special Offers", path: "/special-offers" }]}
        eyebrow="Offers"
        title="Current offers"
        intro={
          active.length
            ? "Verified offers available right now."
            : "We don't have any active offers at the moment. Call us and we'll gladly walk you through your options."
        }
      />
      <Section tone="soft">
        <Container>
          {active.length === 0 ? (
            <CTAButton href="/book-appointment" size="lg" uiLocation="offers_empty">
              Book Appointment
            </CTAButton>
          ) : (
            <div className="space-y-16">
              {active.map((o) => (
                <article key={o.id} className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <h2 className="font-heading text-3xl font-semibold">{o.title}</h2>
                    <p className="mt-2 font-heading text-xl text-secondary-dark">{o.priceDisplay}</p>
                  </div>
                  <div className="space-y-5 md:col-span-7">
                    <p className="text-lg text-charcoal">{o.description}</p>
                    <PlainList items={o.includedItems} />
                    <p className="text-sm text-charcoal-muted">{o.termsAndConditions}</p>
                    <CTAButton href="/book-appointment" uiLocation={`offer_${o.id}`}>
                      Request this offer
                    </CTAButton>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
