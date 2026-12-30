/**
 * BOLD look for the patient tools: ink and lime, large type, chunky tiles.
 * The tools' behavior lives in ./patient-tools (shared by every template); this file only
 * holds the classes that give them this template's character. Colors for the
 * illustrations are the --pt-* variables in globals.css.
 */
export const pt = {
  section: "!py-12 sm:!py-16",
  // The first section under a compact page header
  sectionTop: "!pb-12 !pt-7 sm:!pb-16 sm:!pt-8",
  // Type
  h2: "font-heading text-4xl font-bold leading-[1.05] sm:text-5xl",
  h3: "font-heading text-2xl font-bold leading-tight",
  label: "font-heading text-sm font-bold uppercase tracking-wide text-secondary-dark",
  // Surfaces
  panel: "rounded-[1.75rem] border border-surface-sand bg-white",
  inset: "rounded-[1.75rem] bg-surface-sandLight",
  // Actions
  primary: "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-primary px-6 font-heading text-base font-bold text-white transition-colors hover:bg-primary-light",
  secondary: "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-primary bg-white px-6 font-heading text-base font-bold text-primary transition-colors hover:bg-secondary",
  quiet: "inline-flex min-h-[44px] items-center gap-2 font-heading font-bold text-primary underline decoration-secondary decoration-4 underline-offset-4 hover:decoration-primary",
  link: "font-bold text-primary underline decoration-secondary decoration-[3px] underline-offset-4 hover:decoration-primary",
  field: "min-h-[52px] w-full rounded-xl border-2 border-primary bg-white px-4 text-base text-charcoal",
  // Choices
  option: "rounded-2xl border-2 border-surface-sand bg-white transition-colors hover:border-primary",
  optionOn: "rounded-2xl border-2 border-primary bg-secondary",
  chip: "rounded-xl border-2 border-surface-sand bg-white text-primary transition-colors hover:border-primary",
  chipOn: "rounded-xl border-2 border-primary bg-primary text-secondary",
  // Concern cards: tiles that flip to lime
  concernGrid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
  concernCard: "flex h-full items-center gap-4 rounded-[1.75rem] bg-white p-5 text-left transition-colors hover:bg-secondary sm:flex-col sm:items-start sm:justify-between sm:p-6",
  concernArt: "w-20 shrink-0 sm:w-28",
  concernTitle: "font-heading text-xl font-bold leading-tight text-primary sm:text-2xl",
  concernText: "mt-1 text-[15px] leading-snug text-charcoal-muted group-hover:text-primary",
  // Cards for comparisons and guides
  cardGrid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
  card: "h-full rounded-[1.75rem] bg-surface-sandLight p-7 transition-colors hover:bg-secondary",
  guideCard: "flex items-center gap-4 !p-5",
  // Progress and stages
  track: "h-2 overflow-hidden rounded-full bg-surface-sand",
  fill: "h-2 rounded-full bg-primary",
  stage: "rounded-2xl border-2 border-surface-sand bg-white px-4 py-3 text-charcoal-muted hover:border-primary hover:text-primary",
  stageOn: "rounded-2xl border-2 border-primary bg-primary px-4 py-3 text-white",
  stageList: "gap-2",
  marker: "font-heading font-bold text-secondary-dark",
  // Comparison table
  tableHead: "bg-primary text-white",
  tableRow: "border-b-2 border-surface-sand bg-white",
  // Kinds of advice, always paired with an icon and a heading
  care: "rounded-[1.75rem] bg-secondary text-primary",
  avoid: "rounded-[1.75rem] border-2 border-primary bg-[#FFE9A8]",
  contact: "rounded-[1.75rem] border-2 border-primary bg-white",
  emergency: "rounded-[1.75rem] border-2 border-red-700 bg-red-50 text-red-950",
};
