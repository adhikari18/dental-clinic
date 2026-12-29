import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { blogArticles, getBlogArticleBySlug, getRelatedBlogArticles } from "@/content/blogPosts";
import { getRelatedServices } from "@/content/services";
import { clinicConfig } from "@/content/clinicConfig";
import { toolLinksForArticle } from "@/content/patientTools";
import { createPageMetadata } from "@/lib/seo";
import { getBlogArticleSchema } from "@/lib/structuredData";
import { FAQAccordion } from "@/components/FAQAccordion";
import { BlogCard } from "@/components/BlogCard";
import { FinalCTASection } from "@/components/FinalCTASection";
import { JsonLd } from "@/components/JsonLd";
import { ToolLinks } from "@/components/patient-tools/ToolLinks";
import { pt } from "@/components/patientToolsTheme";
import { Container, Section, PageHeader, PlainList } from "@/components/ui";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getBlogArticleBySlug(slug);
  if (!a) {
    return createPageMetadata({
      title: `Article Not Found | ${clinicConfig.name}`,
      description: "This article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }
  return createPageMetadata({
    title: a.metaTitle,
    description: a.metaDescription,
    path: `/blog/${a.slug}`,
    ogType: "article",
    publishedTime: a.publishedAt,
    modifiedTime: a.updatedAt,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const a = getBlogArticleBySlug(slug);
  if (!a) notFound();
  const services = getRelatedServices(a.relatedServiceSlugs);
  const more = getRelatedBlogArticles(a.relatedArticleSlugs);
  const tools = toolLinksForArticle(a.slug);

  return (
    <>
      <JsonLd data={getBlogArticleSchema(a)} />
      <PageHeader
        crumbs={[
          { name: "Learn", path: "/blog" },
          { name: a.title, path: `/blog/${a.slug}` },
        ]}
        eyebrow={`${a.category} · ${a.readingTimeMinutes} min read`}
        title={a.title}
        intro={a.excerpt}
      >
        <p className="text-sm text-charcoal-muted">
          Updated <time dateTime={a.updatedAt}>{a.updatedAt}</time>
        </p>
      </PageHeader>

      <Section tone="soft" className="!py-14 sm:!py-20">
        <Container narrow>
          <div className="rounded-3xl bg-surface-white p-8">
            <h2 className="font-heading text-lg font-semibold">In short</h2>
            <div className="mt-4">
              <PlainList items={a.keyTakeaways} />
            </div>
          </div>

          <div className="mt-16 space-y-14">
            {a.sections.map((s) => (
              <section key={s.heading} className="space-y-5">
                <h2 className="font-heading text-3xl font-semibold">{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-charcoal">
                    {p}
                  </p>
                ))}
                {s.bulletPoints && <PlainList items={s.bulletPoints} />}
                {s.comparisonTable && (
                  <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={s.comparisonTable.caption || s.heading}>
                    <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
                      <caption className="pb-3 text-left text-sm font-medium text-charcoal-muted">
                        {s.comparisonTable.caption}
                      </caption>
                      <thead>
                        <tr className="border-b-2 border-primary/20">
                          {s.comparisonTable.headers.map((h) => (
                            <th key={h} scope="col" className="py-3 pr-4 font-heading font-semibold text-primary">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.comparisonTable.rows.map((r, i) => (
                          <tr key={i} className="border-b border-surface-sand align-top">
                            {r.map((c, j) => (
                              <td key={j} className={`py-4 pr-4 ${j === 0 ? "font-medium text-primary" : "text-charcoal"}`}>
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {a.faqs.length > 0 && (
            <div className="mt-16 space-y-6">
              <h2 className="font-heading text-3xl font-semibold">Questions</h2>
              <FAQAccordion faqs={a.faqs} />
            </div>
          )}

          {tools.length > 0 && (
            <div className="mt-16">
              <h2 className={`mb-5 ${pt.h3}`}>Explore it yourself</h2>
              <ToolLinks links={tools} />
            </div>
          )}

          {services.length > 0 && (
            <div className="mt-16 border-t border-surface-sand pt-10">
              <h2 className="font-heading text-xl font-semibold">Related care</h2>
              <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-primary underline underline-offset-4">
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-charcoal-muted">
                This article is general education, not a diagnosis. Book an exam for advice about your own teeth.
              </p>
            </div>
          )}
        </Container>
      </Section>

      {more.length > 0 && (
        <Section tone="white" labelledBy="more-heading">
          <Container>
            <h2 id="more-heading" className="font-heading text-3xl font-semibold">
              Keep reading
            </h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              {more.map((m) => (
                <BlogCard key={m.slug} article={m} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <FinalCTASection uiLocation={`blog_${a.slug}`} />
    </>
  );
}
