import type { Review } from "@/lib/patient-tools/review.mjs";
import type { Step } from "@/lib/patient-tools/navigator.mjs";
import type { ToothType } from "@/lib/patient-tools/teeth.mjs";
import type { ServiceFAQ } from "../types";

export type { Review, Step, ToothType };

export type ToolId = "dentalConcerns" | "toothExplorer" | "treatmentComparison" | "aftercare";

export interface PatientToolsSettings {
  tools: Record<ToolId, boolean>;
  /** Empty values fall back to the after-hours details in clinic.json. */
  afterHours: { phone?: string; note?: string };
  aftercareCards: { logo?: string; callToAction: string; showAfterHours: boolean };
}

export interface UrgentGuidance {
  review: Review;
  banner: string;
  emergency: { heading: string; signs: string[] };
  callNow: { heading: string; signs: string[] };
  firstAid: { title: string; steps: string[] }[];
}

/** "emergency" sends the visitor to an emergency room, "call" asks them to phone the clinic. */
export type Urgency = "emergency" | "call";

export interface NavigatorQuestion {
  id: string;
  prompt: string;
  help?: string;
  multiple: boolean;
  options: { id: string; label: string; urgent?: Urgency }[];
}

export interface Concern {
  slug: string;
  title: string;
  cardText: string;
  illustration: string;
  order: number;
  review: Review;
  steps: Step[];
  summary: string;
  explanations: { title: string; text: string }[];
  examine: string[];
  nextSteps: string[];
  questionsToAsk: string[];
  relatedServiceSlugs: string[];
  relatedArticleSlugs: string[];
}

export type ExplorerArea = "teeth" | "gums" | "jaw";

export interface ExplorerTopic {
  title: string;
  role: string;
  notice: string;
  commonConcerns: string[];
  relatedServiceSlugs: string[];
  relatedArticleSlugs: string[];
}

export interface ToothExplorerContent {
  review: Review;
  toothTypes: Record<ToothType, ExplorerTopic>;
  regions: Record<"gums" | "jaw", ExplorerTopic>;
  layers: { id: string; title: string; text: string }[];
  /** What visitors can say they notice, and the parts of the mouth it applies to. */
  experiences: { label: string; concern: string; areas: ExplorerArea[] }[];
}

export const COMPARISON_ROWS = [
  ["what", "What it is"],
  ["concerns", "What it helps with"],
  ["candidates", "Who it may suit"],
  ["procedure", "How it works"],
  ["comfort", "Comfort during treatment"],
  ["visits", "Number of visits"],
  ["timeline", "Timeline"],
  ["recovery", "Recovery"],
  ["durability", "How long it can last"],
  ["maintenance", "Looking after it"],
  ["appearance", "Appearance"],
  ["toothStructure", "Effect on your teeth and bone"],
  ["advantages", "Advantages"],
  ["limitations", "Limitations"],
  ["questions", "Questions to ask your dentist"],
] as const;

export type ComparisonRow = (typeof COMPARISON_ROWS)[number][0];

export interface ComparisonCell {
  headline: string;
  points: string[];
  /** Technical explanation, shown on request. */
  detail?: string;
  /** New wording a dentist hasn't checked. It stays out of the live site; the rest of the page doesn't. */
  pending?: boolean;
}

/** One stage of the drawing that shows how a treatment works. */
export interface ProcedureStep {
  /** A scene from lib/patient-tools/procedures.mjs. */
  scene: string;
  caption: string;
}

export interface Treatment {
  slug: string;
  name: string;
  order: number;
  /** Treatments with different situations aren't alternatives to each other. */
  situation: string;
  serviceSlug?: string;
  aftercareSlug?: string;
  compareWith: string[];
  review: Review;
  /** Empty when a drawing wouldn't help. */
  steps: ProcedureStep[];
  details: Partial<Record<ComparisonRow, ComparisonCell>>;
}

export interface CuratedComparison {
  slug: string;
  title: string;
  cardText: string;
  metaTitle: string;
  metaDescription: string;
  order: number;
  treatments: string[];
  review: Review;
  intro: string[];
  whenItDepends: string;
  faqs: ServiceFAQ[];
  relatedArticleSlugs: string[];
}

export interface RecoveryStage {
  label: string;
  startDay: number;
  endDay: number | null;
  headline: string;
  expect: string[];
  normal: string[];
  eat: string[];
  care: string[];
  avoid: string[];
  hygiene: string[];
  /** Extra reasons to call at this stage, added to the guide's own list. */
  contact: string[];
  checklist: string[];
  faqs: ServiceFAQ[];
}

export interface AftercareGuide {
  slug: string;
  treatmentName: string;
  title: string;
  metaDescription: string;
  cardText: string;
  order: number;
  serviceSlug?: string;
  review: Review;
  intro: string;
  stages: RecoveryStage[];
  contactClinic: string[];
  /** Emergency signs for this treatment, added to the shared urgent guidance. */
  emergencySigns: string[];
  faqs: ServiceFAQ[];
}

export interface PageLink {
  href: string;
  title: string;
}

export interface ToolLink extends PageLink {
  tool: ToolId;
  text: string;
}

export interface ClinicContact {
  name: string;
  phoneDisplay: string;
  phoneHref: string;
  afterHoursDisplay: string;
  afterHoursHref: string;
  afterHoursNote: string;
  hours: { days: string; hours: string }[];
}
