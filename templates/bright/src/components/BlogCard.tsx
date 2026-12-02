import Link from "next/link";
import { BookOpen } from "lucide-react";
import type { BlogArticleData } from "@/content/types";

export function BlogCard({ article }: { article: BlogArticleData }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-surface-sand bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-editorial">
      <p className="inline-flex w-fit items-center gap-2 rounded-full bg-sky-subtle px-3 py-1 text-xs font-bold text-primary">
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        {article.category} · {article.readingTimeMinutes} min read
      </p>
      <h2 className="mt-4 font-heading text-xl font-extrabold leading-snug text-primary-dark sm:text-2xl">
        <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0 hover:underline">
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{article.excerpt}</p>
    </article>
  );
}
