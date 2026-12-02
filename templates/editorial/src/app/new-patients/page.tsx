import { createPageMetadata } from "@/lib/seo";
import { clinicConfig, generalFaqs } from "@/content/clinicConfig";
import { CTAButton } from "@/components/CTAButton";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Container, Section, PageHeader, SectionTitle, PlainList } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `New Patients | Your First Visit at ${clinicConfig.name}`,
  description: `Joining ${clinicConfig.name} in ${clinicConfig.cityState}? See what happens at your first dental visit and how to prepare.`,
  path: "/new-patients",
});

const steps = [
  { title: "Welcome", text: "A friendly check-in and a quick look around." },
  { title: "Conversation", text: "We talk through your health, comfort and goals before anything else." },
  { title: "Imaging & exam", text: "Digital images and a gentle exam, shown to you on screen." },
  { title: "Your plan", text: "A clear plan and written estimate. No pressure." },
];

export default function NewPatientsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "New Patients", path: "/new-patients" }]}
        eyebrow="New patients"
        title="Your first visit, made easy."
        intro="Allow about 60–75 minutes. Whether it's been six months or six years, you'll be welcomed without judgment."
      >
        <div className="flex flex-col gap-3 pt-4 sm:flex-row">
          <CTAButton href="/book-appointment" size="lg" uiLocation="new_patients_hero">
            Book Your First Visit
          </CTAButton>
          <CTAButton href="/patient-forms" variant="outline" size="lg" uiLocation="new_patients_forms">
            Patient Forms
          </CTAButton>
        </div>
      </PageHeader>

      <Section tone="soft" labelledBy="steps-heading">
        <Container>
          <SectionTitle id="steps-heading" eyebrow="The visit" title="What happens, step by step." />
          <ol className="mt-14 grid gap-12 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <p className="font-heading text-sm text-secondary-dark">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-heading text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-charcoal-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="white" labelledBy="prepare-heading">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <h2 id="prepare-heading" className="font-heading text-3xl font-semibold md:col-span-5 sm:text-4xl">
              How to prepare
            </h2>
            <div className="md:col-span-7">
              <PlainList
                items={[
                  "Complete your patient forms ahead of time, if you can.",
                  "Bring a photo ID and your insurance card.",
                  "Bring a list of current medications.",
                  `If you have recent X-rays, ask your previous office to send them to ${clinicConfig.contact.email}.`,
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="soft" labelledBy="nfaq-heading">
        <Container narrow>
          <SectionTitle id="nfaq-heading" title="Common questions." />
          <div className="mt-12">
            <FAQAccordion faqs={generalFaqs.slice(0, 4)} includeSchema={false} />
          </div>
        </Container>
      </Section>

      <FinalCTASection uiLocation="new_patients_bottom" />
    </>
  );
}
