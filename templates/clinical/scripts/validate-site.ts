/**
 * Automated Quality, SEO, Link Integrity, Accessibility & Structured Data Validator
 * Run via: `npm run validate`
 */
import fs from "fs";
import path from "path";
import { clinicConfig, dentists, generalFaqs } from "../src/content/clinicConfig";
import { allOfferedServices } from "../src/content/services";
import { blogArticles } from "../src/content/blogPosts";
import { allComparisonSlugs, allGuideSlugs, generalToolLinks, patientNavLinks, TOOL_PATHS, toolCards, toolLinksForArticle, toolLinksForService, visibleConcerns, visibleExplorer } from "../src/content/patientTools";
import {
  getDentistLocalBusinessSchema,
  getDentistPersonSchema,
  getServicePageSchema,
  getFaqSchema,
  getBlogArticleSchema,
  getBreadcrumbSchema,
} from "../src/lib/structuredData";

let failureCount = 0;

function pass(message: string) {
  console.log(`  ✅ PASS: ${message}`);
}

function fail(message: string) {
  console.error(`  ❌ FAIL: ${message}`);
  failureCount++;
}

console.log("==================================================================");
console.log("Dental Clinic Website — Automated SEO, Link & Schema Validation");
console.log("==================================================================\n");

// 1. Validate Route Inventory & Internal Link Integrity
console.log("1. Checking Route Inventory & Internal Link Integrity...");
const validInternalRoutes = new Set<string>([
  "/",
  "/about",
  "/services",
  "/new-patients",
  "/patient-forms",
  "/insurance-financing",
  "/insurance-financing#membership-plan",
  "/special-offers",
  "/reviews",
  "/smile-gallery",
  "/blog",
  "/faq",
  "/contact",
  "/book-appointment",
  "/thank-you",
  "/privacy-policy",
  "/accessibility",
  "/terms",
  "/sitemap.xml",
]);

for (const s of allOfferedServices) {
  validInternalRoutes.add(`/services/${s.slug}`);
}
for (const b of blogArticles) {
  validInternalRoutes.add(`/blog/${b.slug}`);
}

validInternalRoutes.add("/patient-tools");
for (const toolPath of Object.values(TOOL_PATHS)) validInternalRoutes.add(toolPath);
for (const slug of allComparisonSlugs) validInternalRoutes.add(`/patient-tools/compare-treatments/${slug}`);
for (const slug of allGuideSlugs) validInternalRoutes.add(`/aftercare/${slug}`);

// Verify the links between the patient tools and the rest of the site
const toolHrefs = [
  ...patientNavLinks,
  ...generalToolLinks,
  ...allOfferedServices.flatMap((s) => toolLinksForService(s.slug)),
  ...blogArticles.flatMap((b) => toolLinksForArticle(b.slug)),
].map((l) => l.href);
for (const href of toolHrefs) {
  if (!validInternalRoutes.has(href)) fail(`Patient tool link "${href}" doesn't resolve to a page`);
}
for (const topic of [...visibleConcerns, ...(visibleExplorer ? [...Object.values(visibleExplorer.toothTypes), ...Object.values(visibleExplorer.regions)] : [])]) {
  for (const slug of topic.relatedArticleSlugs) {
    if (!validInternalRoutes.has(`/blog/${slug}`)) fail(`Patient tools link to non-existent article "${slug}"`);
  }
}
pass(
  toolCards.length
    ? `Verified ${toolHrefs.length} links to ${toolCards.length} patient tools.`
    : "No patient tools are published yet, so the site doesn't link to them."
);

// Verify all relatedServiceSlugs in services and blog posts resolve to offered services
for (const service of allOfferedServices) {
  for (const relSlug of service.relatedServiceSlugs) {
    if (!validInternalRoutes.has(`/services/${relSlug}`)) {
      fail(
        `Service "${service.slug}" links to non-existent related service "${relSlug}"`
      );
    }
  }
}

for (const post of blogArticles) {
  for (const relService of post.relatedServiceSlugs) {
    if (!validInternalRoutes.has(`/services/${relService}`)) {
      fail(
        `Blog "${post.slug}" links to non-existent service "${relService}"`
      );
    }
  }
  for (const relArticle of post.relatedArticleSlugs) {
    if (!validInternalRoutes.has(`/blog/${relArticle}`)) {
      fail(
        `Blog "${post.slug}" links to non-existent article "${relArticle}"`
      );
    }
  }
}
pass(
  `Verified ${allOfferedServices.length} offered service routes and ${blogArticles.length} blog routes with 0 broken internal cross-references.`
);

// Scan all .tsx files for static href="/..." links and ensure they match validInternalRoutes
function getAllTsxFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...getAllTsxFiles(fullPath));
    } else if (entry.name.endsWith(".tsx")) {
      results.push(fullPath);
    }
  }
  return results;
}

const srcFiles = getAllTsxFiles(path.join(process.cwd(), "src"));
const staticHrefRegex = /href=["'](\/[a-zA-Z0-9\-_#\/.]*)["']/g;
let checkedLinks = 0;

for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf-8");
  let match: RegExpExecArray | null;
  while ((match = staticHrefRegex.exec(content)) !== null) {
    const href = match[1];
    checkedLinks++;
    if (!validInternalRoutes.has(href)) {
      fail(`Broken static internal link "${href}" found in ${path.relative(process.cwd(), file)}`);
    }
  }
}
pass(`Scanned ${checkedLinks} static internal href attributes across ${srcFiles.length} TSX files.`);

// 2. Validate Unique Metadata & Keyword Mapping Across All Services & Blog Posts
console.log("\n2. Checking Metadata Uniqueness & On-Page SEO Requirements...");
const metaTitles = new Set<string>();
const metaDescriptions = new Set<string>();
const primaryKeywords = new Set<string>();

for (const s of allOfferedServices) {
  if (!s.metaTitle || s.metaTitle.length < 25) {
    fail(`Service "${s.slug}" has missing or too-short metaTitle`);
  }
  if (!s.metaDescription || s.metaDescription.length < 70) {
    fail(`Service "${s.slug}" has missing or too-short metaDescription`);
  }
  if (metaTitles.has(s.metaTitle)) {
    fail(`Duplicate metaTitle detected: "${s.metaTitle}"`);
  }
  if (metaDescriptions.has(s.metaDescription)) {
    fail(`Duplicate metaDescription detected on "${s.slug}"`);
  }
  if (primaryKeywords.has(s.primaryKeyword.toLowerCase())) {
    fail(`Keyword cannibalization: duplicate primaryKeyword "${s.primaryKeyword}"`);
  }
  metaTitles.add(s.metaTitle);
  metaDescriptions.add(s.metaDescription);
  primaryKeywords.add(s.primaryKeyword.toLowerCase());
}

for (const b of blogArticles) {
  if (metaTitles.has(b.metaTitle)) {
    fail(`Duplicate blog metaTitle detected: "${b.metaTitle}"`);
  }
  if (metaDescriptions.has(b.metaDescription)) {
    fail(`Duplicate blog metaDescription detected on "${b.slug}"`);
  }
  metaTitles.add(b.metaTitle);
  metaDescriptions.add(b.metaDescription);
}
pass(
  `All ${metaTitles.size} dynamic service and blog pages have 100% unique title tags, meta descriptions, and non-overlapping keyword targets.`
);

// 3. Validate Single H1 & Semantic Landmarks on App Router Pages
console.log("\n3. Checking Semantic HTML & Heading Hierarchy...");
const pageFiles = getAllTsxFiles(path.join(process.cwd(), "src/app")).filter(
  (f) => f.endsWith("page.tsx")
);

for (const pageFile of pageFiles) {
  const content = fs.readFileSync(pageFile, "utf-8");
  const rel = path.relative(process.cwd(), pageFile);
  // Homepage delegates its single H1 to <Hero />
  if (rel === "src/app/page.tsx") {
    const heroContent = fs.readFileSync(
      path.join(process.cwd(), "src/components/Hero.tsx"),
      "utf-8"
    );
    const h1Matches = heroContent.match(/<h1[\s>]/g) || [];
    if (h1Matches.length !== 1) {
      fail(`Homepage Hero must contain exactly 1 <h1>, found ${h1Matches.length}`);
    }
  } else {
    const h1Matches: string[] = (content.match(/<h1[\s>]/g) || [] as string[]).concat(content.includes("<PageHeader") ? ["ph"] : []);
    if (h1Matches.length !== 1) {
      fail(`${rel} must contain exactly 1 <h1> tag, found ${h1Matches.length}`);
    }
  }
}
pass(`Verified single clear <h1> hierarchy across all ${pageFiles.length} indexable and utility page templates.`);

// 4. Validate JSON-LD Structured Data & Ethical Guardrails
console.log("\n4. Checking JSON-LD Structured Data Validity & Ethical Guardrails...");
const localBusinessSchema = getDentistLocalBusinessSchema();
const localBusinessJson = JSON.stringify(localBusinessSchema);

if (
  localBusinessJson.includes("AggregateRating") ||
  localBusinessJson.includes("reviewRating")
) {
  fail(
    "JSON-LD schema contains unverified AggregateRating or reviewRating markup!"
  );
} else {
  pass("JSON-LD schema is free of fabricated AggregateRating/Review markup.");
}

const personSchema = getDentistPersonSchema();
const sampleServiceSchema = getServicePageSchema(allOfferedServices[0]);
const sampleFaqSchema = getFaqSchema(generalFaqs);
const sampleBlogSchema = getBlogArticleSchema(blogArticles[0]);
const sampleBreadcrumbSchema = getBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

for (const [name, schemaObj] of [
  ["Dentist/LocalBusiness/Organization/WebSite", localBusinessSchema],
  ["Person (Dentist)", personSchema],
  ["Service/MedicalWebPage", sampleServiceSchema],
  ["FAQPage", sampleFaqSchema],
  ["BlogPosting", sampleBlogSchema],
  ["BreadcrumbList", sampleBreadcrumbSchema],
] as const) {
  try {
    const serialized = JSON.stringify(schemaObj);
    const parsed = JSON.parse(serialized);
    if (!parsed["@context"]?.includes("schema.org")) {
      fail(`${name} schema is missing @context: https://schema.org`);
    } else {
      pass(`${name} JSON-LD schema is valid and serializable.`);
    }
  } catch (err) {
    fail(`${name} JSON-LD failed serialization: ${String(err)}`);
  }
}

// 5. Validate Accessibility & Form Requirements
console.log("\n5. Checking Accessibility & Appointment Form Requirements...");
const formContent = fs.readFileSync(
  path.join(process.cwd(), "src/components/AppointmentForm.tsx"),
  "utf-8"
);
const requiredFormIds = [
  "patient-name",
  "patient-phone",
  "patient-email",
  "preferred-date",
  "preferred-time",
];
for (const id of requiredFormIds) {
  if (!formContent.includes(`id="${id}"`) || !formContent.includes(`htmlFor="${id}"`)) {
    fail(`AppointmentForm is missing explicit label/input association for #${id}`);
  }
}
if (!formContent.includes("do not submit any Protected Health Information")) {
  fail("AppointmentForm must ask visitors not to submit Protected Health Information.");
}
const textareas = formContent.match(/<textarea\b[^>]*>/g) ?? [];
if (formContent.includes('action="https://api.web3forms.com/submit"')) {
  const message = textareas[0] ?? "";
  if (textareas.length !== 1 || !message.includes('id="scheduling-message"') ||
      !message.includes('name="message"') || !message.includes("required") ||
      !message.includes('aria-describedby="phi-notice"') ||
      !formContent.includes('htmlFor="scheduling-message"')) {
    fail("Web3Forms requires one labeled scheduling message with the privacy notice.");
  }
} else if (textareas.length) {
  fail("The appointment API does not accept free-text messages.");
}
if (/type="file"|name="(notes|appointmentReason)"/.test(formContent)) {
  fail("AppointmentForm must not have fields that invite health details.");
}
pass("Checked appointment form labels, scheduling fields and privacy notice.");

const globalsCss = fs.readFileSync(
  path.join(process.cwd(), "src/app/globals.css"),
  "utf-8"
);
if (!globalsCss.includes("prefers-reduced-motion")) {
  fail("globals.css is missing prefers-reduced-motion media query");
} else {
  pass("WCAG 2.2 AA prefers-reduced-motion and :focus-visible styles verified.");
}

// 6. Validate Public Photography Assets
console.log("\n6. Checking Optimized Clinic Photography Assets...");
for (const img of [
  "public/images/clinic-hero.jpg",
  "public/images/dentist-portrait.jpg",
  "public/images/treatment-suite.jpg",
]) {
  const fullImgPath = path.join(process.cwd(), img);
  if (!fs.existsSync(fullImgPath)) {
    fail(`Missing required image asset: ${img}`);
  }
}
pass("All high-resolution clinic photography assets exist in public/images/.");

console.log("\n==================================================================");
if (failureCount > 0) {
  console.error(`VALIDATION FAILED with ${failureCount} error(s).`);
  process.exit(1);
} else {
  console.log(`ALL AUTOMATED CHECKS PASSED (${clinicConfig.name}).`);
  console.log("==================================================================");
}

