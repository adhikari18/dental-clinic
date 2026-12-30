/**
 * SERENE look for the patient tools: ivory space, serif type, fine brass lines.
 * The tools' behavior lives in ./patient-tools (shared by every template); this file only
 * holds the classes that give them this template's character. Colors for the
 * illustrations are the --pt-* variables in globals.css.
 */
export const pt = {
  section: "!py-16 sm:!py-24",
  // The first section under a compact page header
  sectionTop: "!pb-16 !pt-8 sm:!pb-24 sm:!pt-10",
  // Type
  h2: "font-heading text-3xl leading-tight sm:text-[2.6rem]",
  h3: "font-heading text-2xl leading-snug",
  label: "text-[13px] font-medium uppercase tracking-[0.2em] text-secondary-dark",
  // Surfaces
  panel: "rounded-sm border border-surface-sand bg-white",
  inset: "rounded-sm bg-surface-sandLight",
  // Actions
  primary: "inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-primary px-6 text-[13px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-primary-dark",
  secondary: "inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm border border-secondary-dark/60 bg-white px-6 text-[13px] font-medium uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary",
  quiet: "inline-flex min-h-[44px] items-center gap-2 text-primary underline decoration-secondary underline-offset-8 hover:text-secondary-dark",
  link: "text-primary underline decoration-secondary underline-offset-4 hover:text-secondary-dark",
  field: "min-h-[50px] w-full rounded-sm border border-charcoal-subtle bg-white px-4 text-base text-charcoal",
  // Choices
  option: "rounded-sm border border-surface-sand bg-white transition-colors hover:border-secondary",
  optionOn: "rounded-sm border border-secondary-dark bg-secondary-subtle",
  chip: "rounded-sm border border-surface-sand bg-white text-primary transition-colors hover:border-secondary",
  chipOn: "rounded-sm border border-primary bg-primary text-white",
  // Concern cards: centered, with room to breathe
  concernGrid: "grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10",
  concernCard: "flex h-full items-center gap-5 border-b border-surface-sand py-5 text-left transition-colors hover:border-secondary lg:flex-col lg:py-8 lg:text-center",
  concernArt: "w-24 shrink-0 lg:w-32",
  concernTitle: "font-heading text-2xl text-primary",
  concernText: "mt-1 text-base text-charcoal-muted",
  // Cards for comparisons and guides
  cardGrid: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
  card: "h-full border border-surface-sand bg-white p-8 transition-colors hover:border-secondary",
  guideCard: "flex items-center gap-4 !p-6",
  // Progress and stages
  track: "h-px bg-secondary-light",
  fill: "h-[3px] -translate-y-px bg-secondary",
  stage: "border-b border-secondary-light px-2 pb-3 text-charcoal-muted hover:border-secondary hover:text-primary",
  stageOn: "border-b-2 border-secondary-dark px-2 pb-3 text-primary",
  stageList: "gap-7",
  marker: "font-heading italic text-secondary-dark",
  // Comparison table
  tableHead: "bg-surface-sandLight border-b border-secondary",
  tableRow: "border-b border-surface-sand",
  // Kinds of advice, always paired with an icon and a heading
  care: "rounded-sm border border-primary/25 bg-[#EDF2EE]",
  avoid: "rounded-sm border border-secondary bg-secondary-subtle",
  contact: "rounded-sm border border-primary bg-white",
  emergency: "rounded-sm border-2 border-red-800 bg-red-50 text-red-950",
};
