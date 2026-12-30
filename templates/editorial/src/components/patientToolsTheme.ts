/**
 * EDITORIAL look for the patient tools: hairlines, generous space, type before boxes.
 * The tools' behavior lives in ./patient-tools (shared by every template); this file only
 * holds the classes that give them this template's character. Colors for the
 * illustrations are the --pt-* variables in globals.css.
 */
export const pt = {
  section: "!py-14 sm:!py-20",
  // The first section under a compact page header
  sectionTop: "!pb-14 !pt-8 sm:!pb-20 sm:!pt-10",
  // Type
  h2: "font-heading text-3xl font-semibold leading-tight sm:text-4xl",
  h3: "font-heading text-xl font-semibold leading-snug",
  label: "text-xs font-semibold uppercase tracking-[0.16em] text-secondary-dark",
  // Surfaces
  panel: "rounded-2xl border border-surface-sand bg-surface-white",
  inset: "rounded-xl bg-surface-soft",
  // Actions
  primary: "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-6 font-heading text-[15px] font-medium text-white transition-colors hover:bg-primary-dark",
  secondary: "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-primary/30 bg-surface-white px-6 font-heading text-[15px] font-medium text-primary transition-colors hover:border-primary",
  quiet: "inline-flex min-h-[44px] items-center gap-2 font-medium text-primary underline underline-offset-4 hover:text-secondary-dark",
  link: "font-medium text-primary underline underline-offset-4 hover:text-secondary-dark",
  field: "min-h-[48px] w-full rounded-lg border border-charcoal-subtle bg-surface-white px-4 text-base text-charcoal",
  // Choices
  option: "border border-surface-sand bg-surface-white rounded-xl hover:border-primary",
  optionOn: "border border-primary bg-secondary-subtle rounded-xl",
  chip: "rounded-full border border-primary/25 bg-surface-white text-primary hover:border-primary",
  chipOn: "rounded-full border border-primary bg-primary text-white",
  // Concern cards: a ruled index rather than boxes
  concernGrid: "grid gap-x-10 border-t border-surface-sand sm:grid-cols-2 lg:grid-cols-3",
  concernCard: "flex items-center gap-5 border-b border-surface-sand py-6 text-left hover:bg-surface-soft",
  concernArt: "w-24 shrink-0",
  concernTitle: "font-heading text-xl font-semibold text-primary group-hover:underline underline-offset-4",
  concernText: "mt-1 text-[15px] text-charcoal-muted",
  // Cards for comparisons and guides
  cardGrid: "grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3",
  card: "border-t border-primary/25 pt-6 pb-8",
  guideCard: "flex items-center gap-4 !pt-5 !pb-6",
  // Progress and stages
  track: "h-px bg-surface-sand",
  fill: "h-[3px] -translate-y-px bg-primary",
  stage: "border-b-2 border-surface-sand px-1 pb-3 text-charcoal-muted hover:border-secondary hover:text-primary",
  stageOn: "border-b-2 border-primary px-1 pb-3 text-primary",
  stageList: "gap-6",
  marker: "font-heading text-secondary-dark",
  // Comparison table
  tableHead: "bg-surface-white border-b-2 border-primary",
  tableRow: "border-b border-surface-sand",
  // Kinds of advice, always paired with an icon and a heading
  care: "rounded-xl border-l-4 border-secondary-dark bg-secondary-subtle",
  avoid: "rounded-xl border-l-4 border-amber-700 bg-amber-50",
  contact: "rounded-xl border-l-4 border-primary bg-surface-white ring-1 ring-surface-sand",
  emergency: "rounded-xl border-2 border-red-700 bg-red-50 text-red-950",
};
