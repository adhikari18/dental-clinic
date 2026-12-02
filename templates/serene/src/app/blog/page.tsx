import { createPageMetadata } from "@/lib/seo";
import { clinicConfig } from "@/content/clinicConfig";
import { blogArticles } from "@/content/blogPosts";
import { BlogCard } from "@/components/BlogCard";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Container, Section, PageHeader } from "@/components/ui";

export const metadata = createPageMetadata({
  title: `Dental Education & Blog | ${clinicConfig.name}, ${clinicConfig.cityState}`,
  description: `Practical dental guides from ${clinicConfig.name}: checkups, crowns vs. fillings, implants vs. bridges, tooth sensitivity, emergencies and whitening.`,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Learn", path: "/blog" }]}
        eyebrow="Learn"
        title="Dental guides in plain language."
        intro="Practical answers to common questions about your teeth, gums and treatment options."
      />
      <Section tone="soft">
        <Container>
          <div className="grid gap-x-16 gap-y-16 md:grid-cols-2">
            {blogArticles.map((a) => (
              <BlogCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </Section>
      <FinalCTASection uiLocation="blog_bottom" />
    </>
  );
}
