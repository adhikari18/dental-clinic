/**
 * CLINICAL look for the patient tools: crisp cards on a grid, precise labels, navy and sky.
 * The tools' behavior lives in ./patient-tools (shared by every template); this file only
 * holds the classes that give them this template's character. Colors for the
 * illustrations are the --pt-* variables in globals.css.
 */
export const pt = {
  section: "!py-12 sm:!py-16",
  // The first section under a compact page header
  sectionTop: "!pb-12 !pt-7 sm:!pb-16 sm:!pt-9",
  // Type
  h2: "font-heading text-2xl font-extrabold leading-tight sm:text-[2.1rem]",
  h3: "font-heading text-lg font-bold leading-snug",
  label: "text-[13px] font-semibold uppercase tracking-[0.12em] text-secondary-dark",
  // Surfaces
  panel: "rounded-xl border border-surface-sand bg-white shadow-card",
  inset: "rounded-xl border border-surface-sand bg-surface-sandLight",
  // Actions
  primary: "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-primary px-5 font-heading text-[15px] font-bold text-white transition-colors hover:bg-primary-light",
  secondary: "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-charcoal-subtle/50 bg-white px-5 font-heading text-[15px] font-bold text-primary transition-colors hover:border-primary",
  quiet: "inline-flex min-h-[44px] items-center gap-2 font-semibold text-primary underline underline-offset-4 hover:text-secondary-dark",
  link: "font-semibold text-primary underline underline-offset-4 hover:text-secondary-dark",
  field: "min-h-[48px] w-full rounded-lg border border-charcoal-subtle bg-white px-4 text-base text-charcoal",
  // Choices
  option: "rounded-lg border border-surface-sand bg-white transition-colors hover:border-secondary-dark hover:bg-secondary-subtle",
  optionOn: "rounded-lg border border-secondary-dark bg-secondary-subtle",
  chip: "rounded-lg border border-surface-sand bg-white text-primary transition-colors hover:border-secondary-dark",
  chipOn: "rounded-lg border border-primary bg-primary text-white",
  // Concern cards: a compact grid sharing one frame
  concernGrid: "grid gap-px overflow-hidden rounded-xl border border-surface-sand bg-white sm:grid-cols-2 lg:grid-cols-4 [&>li]:shadow-[0_0_0_1px_#E2E8F0]",
  concernCard: "flex h-full items-center gap-4 p-5 text-left transition-colors hover:bg-secondary-subtle sm:flex-col sm:items-start",
  concernArt: "w-20 shrink-0",
  concernTitle: "font-heading text-lg font-bold text-primary",
  concernText: "mt-0.5 text-[15px] leading-snug text-charcoal-muted",
  // Cards for comparisons and guides
  cardGrid: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
  card: "h-full rounded-xl border border-surface-sand bg-white p-6 transition-colors hover:border-secondary-dark",
  guideCard: "flex items-center gap-4 !p-5",
  // Progress and stages
  track: "h-1.5 overflow-hidden rounded bg-surface-sand",
  fill: "h-1.5 rounded bg-secondary-dark",
  stage: "border border-surface-sand border-t-4 bg-white px-4 py-2.5 text-charcoal-muted hover:border-t-secondary-light hover:text-primary",
  stageOn: "border border-surface-sand border-t-4 border-t-secondary-dark bg-secondary-subtle px-4 py-2.5 text-primary",
  stageList: "gap-2",
  marker: "font-heading font-bold text-secondary-dark",
  // Comparison table
  tableHead: "bg-primary text-white",
  tableRow: "border-b border-surface-sand even:bg-surface-soft odd:bg-white",
  // Kinds of advice, always paired with an icon and a heading
  care: "rounded-xl border border-success/40 border-t-4 border-t-success bg-success-subtle",
  avoid: "rounded-xl border border-amber-700/30 border-t-4 border-t-amber-700 bg-amber-50",
  contact: "rounded-xl border border-surface-sand border-t-4 border-t-primary bg-white shadow-card",
  emergency: "rounded-xl border-2 border-red-700 bg-red-50 text-red-950",
};
