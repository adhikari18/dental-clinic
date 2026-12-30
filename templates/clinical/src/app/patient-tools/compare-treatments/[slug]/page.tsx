import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { selectionQuery } from "@/lib/patient-tools/comparison.mjs";
import { clinicConfig } from "@/content/clinicConfig";
import { allComparisonSlugs, articleLinks, isPreview, visibleComparisons, visibleTreatments } from "@/content/patientTools";
import { comparedTreatments } from "@/components/patient-tools/comparedTreatments";
import { MainDifferences, ComparisonTable } from "@/components/patient-tools/ComparisonTable";
import { DecisionCTA } from "@/components/patient-tools/DecisionCTA";
import { ProcedureSteps } from "@/components/patient-tools/ProcedureSteps";
import { DraftMarker, ReviewedBy } from "@/components/patient-tools/ReviewNote";
import { PlainLinks } from "@/components/patient-tools/ToolLinks";
import { Unavailable } from "@/components/patient-tools/Unavailable";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container, PageHeader, Section } from "@/components/ui";
import { pt } from "@/components/patientToolsTheme";

interface Props {
  params: Promise<{ slug: string }>;
}

const PATH = "/patient-tools/compare-treatments";

// Unpublished comparisons get a page too (see Unavailable), and static export needs at least one.
export const generateStaticParams = () => (allComparisonSlugs.length ? allComparisonSlugs : ["none"]).map((slug) => ({ slug }));

function load(slug: string) {
  const comparison = visibleComparisons.find((c) => c.slug === slug);
  if (!comparison) return undefined;
  const reviews = [comparison.review, ...visibleTreatments.filter((t) => comparison.treatments.includes(t.slug)).map((t) => t.review)];
  return { comparison, reviews };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = load(slug);
  return createPageMetadata({
    title: page ? `${page.comparison.metaTitle} | ${clinicConfig.name}` : `Treatment Comparison | ${clinicConfig.name}`,
    description: page?.comparison.metaDescription ?? "This treatment comparison isn't available right now.",
    path: `${PATH}/${slug}`,
    noIndex: !page || isPreview(...page.reviews),
  });
}

export default async function CuratedComparisonPage({ params }: Props) {
  const { slug } = await params;
  if (!allComparisonSlugs.includes(slug) && slug !== "none") notFound();
  const page = load(slug);
  const comparison = page?.comparison;
  const compared = comparison?.treatments.map((s) => comparedTreatments.find((t) => t.slug === s)!) ?? [];
  const articles = articleLinks(comparison?.relatedArticleSlugs ?? []);

  return (
    <>
      <PageHeader
        compact
        crumbs={[
          { name: "Patient Tools", path: "/patient-tools" },
          { name: "Compare Treatments", path: PATH },
          { name: comparison?.title ?? "Comparison", path: `${PATH}/${slug}` },
        ]}
        title={comparison?.title ?? "Compare your options."}
        intro={comparison?.intro[0]}
      />
      {!page || !comparison ? (
        <Unavailable message="This comparison isn't available right now. We're happy to explain your options in person or by phone." />
      ) : (
        <>
          <DraftMarker reviews={page.reviews} />
          <Section tone="soft" className={pt.sectionTop}>
            <Container>
              {comparison.intro.slice(1).map((p) => (
                <p key={p} className="mb-4 max-w-3xl text-lg leading-relaxed text-charcoal">
                  {p}
                </p>
              ))}
              <MainDifferences treatments={compared} />
              <div className={`mb-10 p-6 sm:p-7 ${pt.care}`}>
                <h2 className={pt.h3}>What it often depends on</h2>
                <p className="mt-2 max-w-3xl text-lg leading-relaxed text-charcoal">{comparison.whenItDepends}</p>
              </div>
              <ProcedureSteps treatments={compared} />
              <ComparisonTable treatments={compared} title={comparison.title} />
              <div className="pt-no-print mt-10 flex flex-wrap items-center justify-between gap-6">
                <Link href={`${PATH}${selectionQuery(comparison.treatments)}`} className={pt.secondary}>
                  Change or add a treatment <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <ReviewedBy review={comparison.review} />
              </div>
            </Container>
          </Section>
          {comparison.faqs.length > 0 && (
            <Section tone="white" className={`pt-no-print ${pt.section}`}>
              <Container narrow>
                <h2 className={`mb-8 ${pt.h2}`}>Common questions</h2>
                <FAQAccordion faqs={comparison.faqs} />
                {articles.length > 0 && (
                  <div className="mt-10">
                    <h2 className={`mb-3 ${pt.h3}`}>Keep reading</h2>
                    <PlainLinks links={articles} />
                  </div>
                )}
              </Container>
            </Section>
          )}
          <DecisionCTA />
        </>
      )}
    </>
  );
}
