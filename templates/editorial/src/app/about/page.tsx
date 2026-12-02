import Image from "next/image";
import { createPageMetadata } from "@/lib/seo";
import { getDentistPersonSchema } from "@/lib/structuredData";
import { clinicConfig, dentists, teamMembers } from "@/content/clinicConfig";
import { DentistProfile } from "@/components/DentistProfile";
import { FinalCTASection } from "@/components/FinalCTASection";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, PageHeader, SectionTitle } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `About ${clinicConfig.name} | Our Dentist & Team in ${clinicConfig.cityState}`,
  description: `Meet the dentist and team at ${clinicConfig.name} in ${clinicConfig.cityState}, and learn how we approach modern, comfortable dental care.`,
  path: "/about",
});

const values = [
  { title: "Listen first", text: "Every plan starts with your goals, comfort and questions." },
  { title: "Preserve what's natural", text: "We favor conservative, tooth-saving treatment wherever possible." },
  { title: "Be transparent", text: "Clear explanations and written estimates, with no pressure." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getDentistPersonSchema()} />
      <PageHeader
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="Our practice"
        title={`A calmer kind of dental care in ${clinicConfig.cityState}`}
        intro="We built this practice around a simple idea: great dentistry and genuine warmth belong together."
      />

      <Section tone="soft" labelledBy="values-heading">
        <Container>
          <SectionTitle id="values-heading" eyebrow="Philosophy" title="What we believe." />
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="font-heading text-2xl font-medium">{v.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <DentistProfile dentist={dentists[0]} full />
        </Container>
      </Section>

      <Section tone="sand" labelledBy="team-heading">
        <Container>
          <SectionTitle id="team-heading" eyebrow="Team" title="The people you'll meet." />
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {teamMembers.map((m) => (
              <li key={m.id}>
                <h3 className="font-heading text-xl font-medium">{m.name}</h3>
                <p className="text-sm text-secondary-dark">{m.role}</p>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{m.bio}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="white" labelledBy="office-heading">
        <Container>
          <SectionTitle
            id="office-heading"
            eyebrow="The office"
            title="Designed for comfort."
            intro="Natural light, quiet rooms and thoughtful technology to keep every visit relaxed."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              { src: "/images/clinic-hero.jpg", alt: "Reception and lounge" },
              { src: "/images/treatment-suite.jpg", alt: "Private treatment room" },
            ].map((img) => (
              <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface-sand">
                <Image
                  src={img.src}
                  alt={`${img.alt} at ${clinicConfig.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <ul className="mt-14 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {clinicConfig.technologyHighlights.map((t) => (
              <li key={t.name}>
                <h3 className="font-heading text-lg font-semibold">{t.name}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-charcoal-muted">{t.patientBenefit}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCTASection uiLocation="about_bottom" />
    </>
  );
}
