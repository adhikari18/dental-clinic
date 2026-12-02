import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogArticleData } from "@/content/types";

export function BlogCard({ article }: { article: BlogArticleData }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-surface-sand bg-white p-7 shadow-card transition-all hover:border-secondary hover:shadow-editorial">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-secondary-dark">
        <span className="rounded bg-secondary-subtle px-2 py-1">{article.category}</span>
        <span className="text-charcoal-subtle">{article.readingTimeMinutes} min read</span>
      </p>
      <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-primary sm:text-[1.4rem]">
        <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 flex-1 text-base leading-relaxed text-charcoal-muted">{article.excerpt}</p>
      <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-dark">
        Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
