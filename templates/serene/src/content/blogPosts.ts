import fs from "node:fs";
import path from "node:path";
import {
  DATE_PATTERN,
  list,
  matching,
  num,
  obj,
  oneOf,
  optStr,
  str,
  textList,
  type Json,
} from "./parse";
import type { BlogArticleData } from "./types";

/**
 * Blog posts are JSON files in clinics/demo/blog/, one per post, written by the CMS at
 * /admin/. The file name is the post's URL slug. They are read from disk while the site
 * builds, so import this module only from server code (pages, sitemap, scripts), never
 * from a "use client" component.
 */
const BLOG_DIR = path.resolve(process.cwd(), "../../clinics/demo/blog");

const CATEGORIES: readonly BlogArticleData["category"][] = [
  "Preventive Care",
  "Restorative Dentistry",
  "Cosmetic Dentistry",
  "Emergency Care",
  "Patient Education",
];

function parseSection(value: unknown, where: string): BlogArticleData["sections"][number] {
  const o = obj(value, where);
  const bulletPoints = textList(o, "bulletPoints", where, { optional: true });
  const table = parseTable(o.comparisonTable, `${where}.comparisonTable`);
  return {
    heading: str(o, "heading", where),
    paragraphs: textList(o, "paragraphs", where),
    ...(bulletPoints.length ? { bulletPoints } : {}),
    ...(table ? { comparisonTable: table } : {}),
  };
}

/** The CMS stores table rows as `{ cells: [...] }`; pages expect plain lists. Empty means no table. */
function parseTable(value: unknown, where: string) {
  if (value === undefined || value === null) return undefined;
  const o = obj(value, where);
  const caption = optStr(o, "caption", where);
  const headers = textList(o, "headers", where, { optional: true });
  const rows = list(o, "rows", where, (row, at) => textList(obj(row, at), "cells", at), { optional: true });
  if (!caption && !headers.length && !rows.length) return undefined;
  if (!caption) throw new Error(`Content error in ${where}.caption: expected some text.`);
  rows.forEach((cells, i) => {
    if (cells.length !== headers.length) {
      throw new Error(`Content error in ${where}.rows[${i}]: expected ${headers.length} cells, one per column header.`);
    }
  });
  return { caption, headers, rows };
}

function parsePost(o: Json, slug: string): BlogArticleData {
  const where = `blog/${slug}.json`;
  return {
    slug,
    title: str(o, "title", where),
    metaTitle: str(o, "metaTitle", where),
    metaDescription: str(o, "metaDescription", where),
    category: oneOf(o, "category", where, CATEGORIES),
    readingTimeMinutes: num(o, "readingTimeMinutes", where),
    publishedAt: matching(o, "publishedAt", where, DATE_PATTERN, "a date such as 2026-10-02"),
    updatedAt: matching(o, "updatedAt", where, DATE_PATTERN, "a date such as 2026-10-20"),
    authorId: str(o, "authorId", where),
    reviewerId: str(o, "reviewerId", where),
    excerpt: str(o, "excerpt", where),
    keyTakeaways: textList(o, "keyTakeaways", where),
    sections: list(o, "sections", where, parseSection),
    faqs: list(o, "faqs", where, (faq, at) => {
      const f = obj(faq, at);
      return { question: str(f, "question", at), answer: str(f, "answer", at) };
    }, { optional: true }),
    relatedServiceSlugs: textList(o, "relatedServiceSlugs", where, { optional: true }),
    relatedArticleSlugs: textList(o, "relatedArticleSlugs", where, { optional: true }),
  };
}

function loadPosts(): BlogArticleData[] {
  const posts = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      const slug = file.slice(0, -".json".length);
      const where = `blog/${file}`;
      let data: unknown;
      try {
        data = JSON.parse(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
      } catch {
        throw new Error(`Content error in ${where}: the file is not valid JSON.`);
      }
      return parsePost(obj(data, where), slug);
    });
  // Newest first, so a newly published post leads the blog page.
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}

export const blogArticles: BlogArticleData[] = loadPosts();

export function getBlogArticleBySlug(slug: string): BlogArticleData | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

export function getRelatedBlogArticles(slugs: string[]): BlogArticleData[] {
  return slugs
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((a): a is BlogArticleData => Boolean(a));
}
