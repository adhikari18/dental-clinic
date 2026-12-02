import Link from "next/link";
import type { BlogArticleData } from "@/content/types";

export function BlogCard({ article }: { article: BlogArticleData }) {
  return (
    <article className="group">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary-dark">
        {article.category} · {article.readingTimeMinutes} min read
      </p>
      <h2 className="mt-3 font-heading text-2xl font-medium leading-snug text-primary">
        <Link href={`/blog/${article.slug}`} className="hover:underline underline-offset-4">
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
        {article.excerpt}
      </p>
    </article>
  );
}
