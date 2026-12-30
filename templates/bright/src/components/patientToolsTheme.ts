/**
 * BRIGHT look for the patient tools: big rounded cards, cheerful color, bold friendly type.
 * The tools' behavior lives in ./patient-tools (shared by every template); this file only
 * holds the classes that give them this template's character. Colors for the
 * illustrations are the --pt-* variables in globals.css.
 */
export const pt = {
  section: "!py-12 sm:!py-16",
  // The first section under a compact page header
  sectionTop: "!pb-12 !pt-8 sm:!pb-16 sm:!pt-10",
  // Type
  h2: "font-heading text-3xl font-extrabold leading-tight sm:text-4xl",
  h3: "font-heading text-xl font-extrabold leading-snug",
  label: "font-heading text-sm font-extrabold text-coral-dark",
  // Surfaces
  panel: "rounded-[1.75rem] border border-surface-sand bg-white shadow-card",
  inset: "rounded-3xl bg-sky-subtle",
  // Actions
  primary: "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-primary px-6 font-heading text-base font-extrabold text-white shadow-card transition-transform hover:-translate-y-0.5",
  secondary: "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-primary/25 bg-white px-6 font-heading text-base font-extrabold text-primary transition-colors hover:border-primary hover:bg-sky-subtle",
  quiet: "inline-flex min-h-[44px] items-center gap-2 font-bold text-primary underline underline-offset-4 hover:text-primary-dark",
  link: "font-bold text-primary underline underline-offset-4 hover:text-primary-dark",
  field: "min-h-[50px] w-full rounded-2xl border-2 border-charcoal-subtle bg-white px-4 text-base text-charcoal",
  // Choices
  option: "rounded-2xl border-2 border-surface-sand bg-white transition-colors hover:border-primary hover:bg-sky-subtle",
  optionOn: "rounded-2xl border-2 border-primary bg-sky-subtle",
  chip: "rounded-full border-2 border-primary/20 bg-white text-primary transition-colors hover:border-primary hover:bg-sky-subtle",
  chipOn: "rounded-full border-2 border-primary bg-primary text-white",
  // Concern cards: a color for each card in turn
  concernGrid: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>li:nth-child(4n+1)>*]:bg-sky-subtle [&>li:nth-child(4n+2)>*]:bg-secondary-subtle [&>li:nth-child(4n+3)>*]:bg-mint-subtle [&>li:nth-child(4n)>*]:bg-coral-subtle",
  concernCard: "flex items-center gap-4 rounded-[1.75rem] p-5 text-left transition-transform hover:-translate-y-1",
  concernArt: "w-24 shrink-0",
  concernTitle: "font-heading text-xl font-extrabold text-primary-dark",
  concernText: "mt-0.5 text-[15px] text-charcoal-muted",
  // Cards for comparisons and guides
  cardGrid: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
  card: "h-full rounded-[1.75rem] border border-surface-sand bg-white p-6 shadow-card transition-transform hover:-translate-y-1",
  guideCard: "flex items-center gap-4 !p-5",
  // Progress and stages
  track: "h-3 overflow-hidden rounded-full bg-surface-sand",
  fill: "h-3 rounded-full bg-coral",
  stage: "rounded-2xl border-2 border-surface-sand bg-white px-4 py-2.5 text-charcoal-muted hover:border-primary hover:text-primary",
  stageOn: "rounded-2xl border-2 border-primary bg-primary px-4 py-2.5 text-white",
  stageList: "gap-3",
  marker: "font-heading font-extrabold text-coral-dark",
  // Comparison table
  tableHead: "bg-secondary-light",
  tableRow: "border-b-2 border-surface-sand",
  // Kinds of advice, always paired with an icon and a heading
  care: "rounded-[1.75rem] bg-mint-subtle ring-2 ring-inset ring-mint/40",
  avoid: "rounded-[1.75rem] bg-secondary-subtle ring-2 ring-inset ring-secondary",
  contact: "rounded-[1.75rem] bg-sky-subtle ring-2 ring-inset ring-primary/25",
  emergency: "rounded-[1.75rem] border-2 border-red-700 bg-red-50 text-red-950",
};
