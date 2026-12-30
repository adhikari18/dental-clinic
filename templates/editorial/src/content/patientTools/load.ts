import fs from "node:fs";
import path from "node:path";
import { sceneProblem } from "@/lib/patient-tools/procedures.mjs";
import { stageProblem } from "@/lib/patient-tools/recovery.mjs";
import { REVIEW_STATUSES, reviewProblems, type Review } from "@/lib/patient-tools/review.mjs";
import { bool, ID_PATTERN, list, matching, num, obj, oneOf, optStr, str, textList, type Json } from "../parse";
import type { ServiceFAQ } from "../types";
import {
  COMPARISON_ROWS,
  type AftercareGuide,
  type ComparisonCell,
  type ComparisonRow,
  type Concern,
  type CuratedComparison,
  type ExplorerTopic,
  type NavigatorQuestion,
  type PatientToolsSettings,
  type RecoveryStage,
  type Step,
  type ToothExplorerContent,
  type Treatment,
  type UrgentGuidance,
} from "./types";

/**
 * Reads and checks everything in clinics/demo/patient-tools/, which clinic staff edit in
 * the CMS at /admin/. Every file is checked, drafts included, so a mistake stops the build
 * with the file and field to fix. Server only: pages receive just the content that may be
 * shown, from ./index.ts.
 */
const DIR = path.resolve(process.cwd(), "../../clinics/demo/patient-tools");

function problem(where: string, expected: string): never {
  throw new Error(`Content error in ${where}: expected ${expected}.`);
}

function read(file: string): { data: Json; where: string } {
  const where = `patient-tools/${file}`;
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
  } catch {
    problem(where, "a file with valid JSON");
  }
  return { data: obj(data, where), where };
}

/** One file per entry; the file name is the entry's URL. */
function readFolder<T extends { order: number; slug: string }>(folder: string, parse: (o: Json, slug: string, where: string) => T): T[] {
  const dir = path.join(DIR, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      const slug = file.slice(0, -".json".length);
      const { data, where } = read(`${folder}/${file}`);
      if (!ID_PATTERN.test(slug)) problem(where, "a file name with only lowercase letters, numbers and dashes");
      return parse(data, slug, where);
    })
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

function parseReview(value: unknown, where: string): Review {
  const at = `${where}.review`;
  const o = obj(value, at);
  const review: Review = {
    status: oneOf(o, "status", at, REVIEW_STATUSES),
    reviewerName: optStr(o, "reviewerName", at),
    reviewerCredentials: optStr(o, "reviewerCredentials", at),
    lastReviewed: optStr(o, "lastReviewed", at),
    sourceNotes: optStr(o, "sourceNotes", at),
    openItems: textList(o, "openItems", at, { optional: true }),
  };
  const problems = reviewProblems(review);
  if (problems.length) problem(at, `${problems.join(", and ")}, because its status is "${review.status}"`);
  return review;
}

/** Content can't leave draft while required parts are still empty. */
function requireComplete(review: Review, where: string, parts: Record<string, boolean>) {
  if (review.status === "draft") return;
  const missing = Object.keys(parts).filter((name) => !parts[name]);
  if (missing.length) problem(where, `these to be filled in before it is ${review.status}: ${missing.join(", ")}`);
}

const parseFaq = (value: unknown, where: string): ServiceFAQ => {
  const o = obj(value, where);
  return { question: str(o, "question", where), answer: str(o, "answer", where) };
};
const optional = { optional: true };

function parseSettings(): PatientToolsSettings {
  const { data, where } = read("settings.json");
  const tools = obj(data.tools, `${where}.tools`);
  const afterHours = obj(data.afterHours ?? {}, `${where}.afterHours`);
  const cards = obj(data.aftercareCards, `${where}.aftercareCards`);
  return {
    tools: {
      dentalConcerns: bool(tools, "dentalConcerns", `${where}.tools`),
      toothExplorer: bool(tools, "toothExplorer", `${where}.tools`),
      treatmentComparison: bool(tools, "treatmentComparison", `${where}.tools`),
      aftercare: bool(tools, "aftercare", `${where}.tools`),
    },
    afterHours: { phone: optStr(afterHours, "phone", where), note: optStr(afterHours, "note", where) },
    aftercareCards: {
      logo: optStr(cards, "logo", where),
      callToAction: str(cards, "callToAction", `${where}.aftercareCards`),
      showAfterHours: bool(cards, "showAfterHours", `${where}.aftercareCards`),
    },
  };
}

function parseUrgent(): UrgentGuidance {
  const { data, where } = read("urgent-guidance.json");
  const signs = (key: "emergency" | "callNow") => {
    const at = `${where}.${key}`;
    const o = obj(data[key], at);
    const items = textList(o, "signs", at);
    if (!items.length) problem(`${at}.signs`, "at least one sign");
    return { heading: str(o, "heading", at), signs: items };
  };
  return {
    review: parseReview(data.review, where),
    banner: str(data, "banner", where),
    emergency: signs("emergency"),
    callNow: signs("callNow"),
    firstAid: list(data, "firstAid", where, (value, at) => {
      const o = obj(value, at);
      return { title: str(o, "title", at), steps: textList(o, "steps", at) };
    }, optional),
  };
}

function parseQuestions(): { review: Review; questions: NavigatorQuestion[] } {
  const { data, where } = read("navigator-questions.json");
  const id = (o: Json, at: string) => matching(o, "id", at, ID_PATTERN, "lowercase letters, numbers and dashes");
  const questions = list(data, "questions", where, (value, at): NavigatorQuestion => {
    const o = obj(value, at);
    return {
      id: id(o, at),
      prompt: str(o, "prompt", at),
      help: optStr(o, "help", at),
      multiple: bool(o, "multiple", at),
      options: list(o, "options", at, (entry, optionAt) => {
        const option = obj(entry, optionAt);
        const urgent = optStr(option, "urgent", optionAt)
          ? oneOf(option, "urgent", optionAt, ["emergency", "call"] as const)
          : undefined;
        return { id: id(option, optionAt), label: str(option, "label", optionAt), ...(urgent ? { urgent } : {}) };
      }),
    };
  });
  for (const [i, q] of questions.entries()) {
    const at = `${where}.questions[${i}]`;
    if (questions.findIndex((other) => other.id === q.id) !== i) problem(at, `a different id ("${q.id}" is used twice)`);
    if (q.options.length < 2) problem(`${at}.options`, "at least two answers");
    if (new Set(q.options.map((o) => o.id)).size !== q.options.length) problem(`${at}.options`, "a different id for each answer");
  }
  return { review: parseReview(data.review, where), questions };
}

function parseSteps(o: Json, where: string, questions: NavigatorQuestion[]): Step[] {
  const steps = list(o, "steps", where, (value, at): Step => {
    const s = obj(value, at);
    const question = str(s, "question", at);
    // The CMS saves an empty condition when none was set.
    const when = s.showWhen === undefined || s.showWhen === null ? {} : obj(s.showWhen, `${at}.showWhen`);
    const dependsOn = optStr(when, "question", `${at}.showWhen`);
    return { question, ...(dependsOn ? { showWhen: { question: dependsOn, anyOf: textList(when, "anyOf", `${at}.showWhen`) } } : {}) };
  });
  steps.forEach(({ question, showWhen }, i) => {
    const at = `${where}.steps[${i}]`;
    if (!questions.some((q) => q.id === question)) problem(`${at}.question`, `a question id from navigator-questions.json, not "${question}"`);
    if (steps.findIndex((s) => s.question === question) !== i) problem(`${at}.question`, `each question once ("${question}" is repeated)`);
    if (!showWhen) return;
    if (!steps.slice(0, i).some((s) => s.question === showWhen.question)) problem(`${at}.showWhen.question`, "a question asked earlier in the list");
    const ids = questions.find((q) => q.id === showWhen.question)?.options.map((option) => option.id) ?? [];
    const unknown = showWhen.anyOf.filter((id) => !ids.includes(id));
    if (!showWhen.anyOf.length || unknown.length) problem(`${at}.showWhen.anyOf`, `answers to "${showWhen.question}": ${ids.join(", ")}`);
  });
  return steps;
}

function parseConcern(o: Json, slug: string, where: string, questions: NavigatorQuestion[]): Concern {
  const concern: Concern = {
    slug,
    title: str(o, "title", where),
    cardText: str(o, "cardText", where),
    illustration: str(o, "illustration", where),
    order: num(o, "order", where),
    review: parseReview(o.review, where),
    steps: parseSteps(o, where, questions),
    summary: str(o, "summary", where),
    explanations: list(o, "explanations", where, (value, at) => {
      const e = obj(value, at);
      return { title: str(e, "title", at), text: str(e, "text", at) };
    }, optional),
    examine: textList(o, "examine", where, optional),
    nextSteps: textList(o, "nextSteps", where, optional),
    questionsToAsk: textList(o, "questionsToAsk", where, optional),
    relatedServiceSlugs: textList(o, "relatedServiceSlugs", where, optional),
    relatedArticleSlugs: textList(o, "relatedArticleSlugs", where, optional),
  };
  requireComplete(concern.review, where, {
    explanations: concern.explanations.length > 0,
    examine: concern.examine.length > 0,
    nextSteps: concern.nextSteps.length > 0,
    questionsToAsk: concern.questionsToAsk.length > 0,
  });
  return concern;
}

function parseExplorer(): ToothExplorerContent {
  const { data, where } = read("tooth-explorer.json");
  const topics = <K extends string>(key: string, names: readonly K[]) => {
    const group = obj(data[key], `${where}.${key}`);
    return Object.fromEntries(
      names.map((name): [K, ExplorerTopic] => {
        const at = `${where}.${key}.${name}`;
        const o = obj(group[name], at);
        return [name, {
          title: str(o, "title", at),
          role: str(o, "role", at),
          notice: str(o, "notice", at),
          commonConcerns: textList(o, "commonConcerns", at),
          relatedServiceSlugs: textList(o, "relatedServiceSlugs", at, optional),
          relatedArticleSlugs: textList(o, "relatedArticleSlugs", at, optional),
        }];
      })
    ) as Record<K, ExplorerTopic>;
  };
  return {
    review: parseReview(data.review, where),
    toothTypes: topics("toothTypes", ["incisor", "canine", "premolar", "molar", "wisdom"] as const),
    regions: topics("regions", ["gums", "jaw"] as const),
    layers: list(data, "layers", where, (value, at) => {
      const o = obj(value, at);
      return { id: oneOf(o, "id", at, ["enamel", "dentin", "pulp", "gum", "bone"] as const), title: str(o, "title", at), text: str(o, "text", at) };
    }),
    experiences: list(data, "experiences", where, (value, at) => {
      const o = obj(value, at);
      const areas = list(o, "areas", at, (area, areaAt) => oneOf({ area }, "area", areaAt, ["teeth", "gums", "jaw"] as const));
      return { label: str(o, "label", at), concern: str(o, "concern", at), areas };
    }),
  };
}

function parseCell(value: unknown, where: string): ComparisonCell | undefined {
  if (value === undefined || value === null) return undefined;
  const o = obj(value, where);
  const cell = {
    headline: optStr(o, "headline", where) ?? "",
    points: textList(o, "points", where, optional),
    detail: optStr(o, "detail", where),
    pending: o.pending === true,
  };
  return cell.headline || cell.points.length ? cell : undefined;
}

function parseTreatment(o: Json, slug: string, where: string): Treatment {
  const details = obj(o.details, `${where}.details`);
  const cells = Object.fromEntries(
    COMPARISON_ROWS.map(([key]) => [key, parseCell(details[key], `${where}.details.${key}`)]).filter(([, cell]) => cell)
  ) as Partial<Record<ComparisonRow, ComparisonCell>>;
  const steps = list(o, "steps", where, (value, at) => {
    const s = obj(value, at);
    return { scene: str(s, "scene", at), caption: str(s, "caption", at) };
  }, optional);
  const wrong = sceneProblem(steps.map((s) => s.scene));
  if (wrong) problem(`${where}.steps`, wrong);
  const review = parseReview(o.review, where);
  requireComplete(review, where, Object.fromEntries(COMPARISON_ROWS.map(([key, label]) => [label, Boolean(cells[key])])));
  return {
    slug,
    name: str(o, "name", where),
    order: num(o, "order", where),
    situation: str(o, "situation", where),
    serviceSlug: optStr(o, "serviceSlug", where),
    aftercareSlug: optStr(o, "aftercareSlug", where),
    compareWith: textList(o, "compareWith", where, optional),
    review,
    steps,
    details: cells,
  };
}

function parseComparison(o: Json, slug: string, where: string): CuratedComparison {
  const treatments = textList(o, "treatments", where);
  if (treatments.length < 2 || treatments.length > 3) problem(`${where}.treatments`, "two or three treatments");
  return {
    slug,
    title: str(o, "title", where),
    cardText: str(o, "cardText", where),
    metaTitle: str(o, "metaTitle", where),
    metaDescription: str(o, "metaDescription", where),
    order: num(o, "order", where),
    treatments,
    review: parseReview(o.review, where),
    intro: textList(o, "intro", where),
    whenItDepends: str(o, "whenItDepends", where),
    faqs: list(o, "faqs", where, parseFaq, optional),
    relatedArticleSlugs: textList(o, "relatedArticleSlugs", where, optional),
  };
}

function parseStage(value: unknown, where: string): RecoveryStage {
  const o = obj(value, where);
  const day = (key: string) => {
    const n = num(o, key, where);
    if (!Number.isInteger(n) || n < 0) problem(`${where}.${key}`, "a whole number of days, 0 or more");
    return n;
  };
  return {
    label: str(o, "label", where),
    startDay: day("startDay"),
    // Empty means the stage has no end.
    endDay: o.endDay === undefined || o.endDay === null || o.endDay === "" ? null : day("endDay"),
    headline: str(o, "headline", where),
    expect: textList(o, "expect", where, optional),
    normal: textList(o, "normal", where, optional),
    eat: textList(o, "eat", where, optional),
    care: textList(o, "care", where, optional),
    avoid: textList(o, "avoid", where, optional),
    hygiene: textList(o, "hygiene", where, optional),
    contact: textList(o, "contact", where, optional),
    checklist: textList(o, "checklist", where, optional),
    faqs: list(o, "faqs", where, parseFaq, optional),
  };
}

function parseGuide(o: Json, slug: string, where: string): AftercareGuide {
  const stages = list(o, "stages", where, parseStage);
  const wrong = stageProblem(stages);
  if (wrong) problem(`${where}.stages`, wrong);
  const guide: AftercareGuide = {
    slug,
    treatmentName: str(o, "treatmentName", where),
    title: str(o, "title", where),
    metaDescription: str(o, "metaDescription", where),
    cardText: str(o, "cardText", where),
    order: num(o, "order", where),
    serviceSlug: optStr(o, "serviceSlug", where),
    review: parseReview(o.review, where),
    intro: str(o, "intro", where),
    stages,
    contactClinic: textList(o, "contactClinic", where, optional),
    emergencySigns: textList(o, "emergencySigns", where, optional),
    faqs: list(o, "faqs", where, parseFaq, optional),
  };
  requireComplete(guide.review, where, {
    contactClinic: guide.contactClinic.length > 0,
    ...Object.fromEntries(
      stages.flatMap((s) => [
        [`${s.label}: what to expect`, s.expect.length > 0],
        [`${s.label}: how to care for the area`, s.care.length > 0],
        [`${s.label}: what may be normal`, s.normal.length > 0],
      ])
    ),
  });
  return guide;
}

export const settings = parseSettings();
export const urgentGuidance = parseUrgent();
export const navigatorQuestions = parseQuestions();
export const toothExplorer = parseExplorer();
export const allConcerns = readFolder("concerns", (o, slug, where) => parseConcern(o, slug, where, navigatorQuestions.questions));
export const allTreatments = readFolder("treatments", parseTreatment);
export const allComparisons = readFolder("comparisons", parseComparison);
export const allGuides = readFolder("aftercare", parseGuide);

/** Checks that need more than one file: links between entries, and what must be published first. */
function checkReferences() {
  const isLive = (review: Review) => review.status === "published";
  const needs = (where: string, review: Review, file: string, dependency: Review) => {
    if (isLive(review) && !isLive(dependency)) problem(where, `patient-tools/${file} to be published first`);
  };
  const urgentFile = "urgent-guidance.json";

  for (const c of allConcerns) {
    const where = `patient-tools/concerns/${c.slug}.json`;
    needs(where, c.review, urgentFile, urgentGuidance.review);
    needs(where, c.review, "navigator-questions.json", navigatorQuestions.review);
  }
  for (const [i, e] of toothExplorer.experiences.entries()) {
    if (!allConcerns.some((c) => c.slug === e.concern)) {
      problem(`patient-tools/tooth-explorer.json.experiences[${i}].concern`, `the name of a concern, not "${e.concern}"`);
    }
  }
  for (const t of allTreatments) {
    const where = `patient-tools/treatments/${t.slug}.json`;
    const unknown = t.compareWith.find((slug) => !allTreatments.some((other) => other.slug === slug));
    if (unknown) problem(`${where}.compareWith`, `treatments from the comparison tool, not "${unknown}"`);
    if (t.aftercareSlug && !allGuides.some((g) => g.slug === t.aftercareSlug)) {
      problem(`${where}.aftercareSlug`, `an aftercare guide, not "${t.aftercareSlug}"`);
    }
  }
  for (const c of allComparisons) {
    const where = `patient-tools/comparisons/${c.slug}.json`;
    for (const slug of c.treatments) {
      const treatment = allTreatments.find((t) => t.slug === slug);
      if (!treatment) problem(`${where}.treatments`, `treatments from the comparison tool, not "${slug}"`);
      needs(where, c.review, `treatments/${slug}.json`, treatment.review);
    }
  }
  for (const g of allGuides) needs(`patient-tools/aftercare/${g.slug}.json`, g.review, urgentFile, urgentGuidance.review);
}
checkReferences();
