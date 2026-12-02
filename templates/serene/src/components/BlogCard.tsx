import Link from "next/link";
import type { BlogArticleData } from "@/content/types";

export function BlogCard({ article }: { article: BlogArticleData }) {
  return (
    <article className="group border-t border-secondary/60 pt-7">
      <p className="text-[12px] uppercase tracking-[0.24em] text-secondary-dark">
        {article.category} · {article.readingTimeMinutes} min read
      </p>
      <h2 className="mt-4 font-heading text-2xl leading-snug text-primary sm:text-[1.7rem]">
        <Link href={`/blog/${article.slug}`} className="transition-colors hover:text-secondary-dark">
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{article.excerpt}</p>
    </article>
  );
}
