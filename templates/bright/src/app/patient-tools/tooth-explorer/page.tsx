import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { articleLinks, available, isPreview, serviceLinks, visibleConcerns, visibleExplorer } from "@/content/patientTools";
import type { ExplorerTopic } from "@/content/patientTools/types";
import { DraftMarker, ReviewedBy } from "@/components/patient-tools/ReviewNote";
import { ToothExplorer, type TopicWithLinks } from "@/components/patient-tools/ToothExplorer";
import { Unavailable } from "@/components/patient-tools/Unavailable";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Container, PageHeader, Section } from "@/components/ui";
import { pt } from "@/components/patientToolsTheme";

export const metadata = createPageMetadata({
  title: `Interactive Tooth Explorer | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: "Explore all 32 permanent teeth on an interactive dental chart. See what each tooth does, its number, common concerns and how it's looked after.",
  path: "/patient-tools/tooth-explorer",
  noIndex: !available.toothExplorer || isPreview(visibleExplorer?.review),
});

const withLinks = <K extends string>(topics: Record<K, ExplorerTopic>) =>
  Object.fromEntries(
    (Object.entries(topics) as [K, ExplorerTopic][]).map(([key, t]) => [
      key,
      { title: t.title, role: t.role, notice: t.notice, commonConcerns: t.commonConcerns, services: serviceLinks(t.relatedServiceSlugs), articles: articleLinks(t.relatedArticleSlugs) },
    ])
  ) as Record<K, TopicWithLinks>;

export default function ToothExplorerPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Patient Tools", path: "/patient-tools" },
          { name: "Tooth Explorer", path: "/patient-tools/tooth-explorer" },
        ]}
        eyebrow="Interactive tooth explorer"
        title="Get to know your teeth."
        intro={visibleExplorer ? "Select any tooth to see what it does and how we look after it." : undefined}
      />
      {!visibleExplorer ? (
        <Unavailable message="The tooth explorer isn't available right now. If you have a question about a tooth, call us and we'll help." />
      ) : (
        <>
          <DraftMarker reviews={[visibleExplorer.review]} />
          <Section tone="soft" className={pt.section}>
            <Container>
              <ToothExplorer
                toothTypes={withLinks(visibleExplorer.toothTypes)}
                regions={withLinks(visibleExplorer.regions)}
                layers={visibleExplorer.layers}
                // Each choice opens the navigator, so only offer concerns it has.
                experiences={visibleExplorer.experiences.filter((e) => visibleConcerns.some((c) => c.slug === e.concern))}
              />
              <ReviewedBy review={visibleExplorer.review} className="mt-10" />
            </Container>
          </Section>
          <FinalCTASection uiLocation="tooth_explorer" />
        </>
      )}
    </>
  );
}
