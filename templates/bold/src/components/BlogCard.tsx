import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogArticleData } from "@/content/types";

export function BlogCard({ article }: { article: BlogArticleData }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-surface-sand bg-white p-7 transition-colors hover:border-primary">
      <div className="flex items-start justify-between gap-4">
        <p className="rounded-md bg-surface-sandLight px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wide text-primary">
          {article.category} · {article.readingTimeMinutes} min
        </p>
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-sandLight transition-all group-hover:rotate-45 group-hover:bg-secondary">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <h2 className="mt-8 font-heading text-2xl font-bold leading-tight text-primary">
        <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{article.excerpt}</p>
    </article>
  );
}
