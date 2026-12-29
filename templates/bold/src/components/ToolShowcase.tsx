import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ToolCard } from "@/content/patientTools";
import { Illustration } from "./patient-tools/Illustration";

const tones = {
  dentalConcerns: { tile: "bg-primary", title: "text-white", text: "text-white/80", arrow: "bg-secondary text-primary", art: "[--pt-ink:#fff] [--pt-wash:#1F2937]" },
  toothExplorer: { tile: "bg-secondary", title: "text-primary", text: "text-primary", arrow: "bg-primary text-secondary", art: "[--pt-accent-soft:#fff] [--pt-wash:#DDF9B8] [--pt-pop:#fff]" },
  treatmentComparison: { tile: "bg-surface-sandLight", title: "text-primary", text: "text-charcoal-muted", arrow: "bg-primary text-secondary", art: "[--pt-wash:#fff]" },
  aftercare: { tile: "bg-white ring-2 ring-inset ring-primary", title: "text-primary", text: "text-charcoal-muted", arrow: "bg-primary text-secondary", art: "" },
};

/** The patient tools as a bento: wide and narrow tiles in turn. */
export function ToolShowcase({ tools }: { tools: ToolCard[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
      {tools.map((t, i) => {
        const tone = tones[t.tool];
        return (
          <li key={t.tool} className={i % 4 === 0 || i % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5"}>
            <Link href={t.href} className={`group flex h-full min-h-[260px] items-end justify-between gap-4 rounded-[1.75rem] p-6 sm:p-9 ${tone.tile}`}>
              <span className="flex h-full min-w-0 flex-col">
                <span className={`block max-w-[11ch] font-heading text-[1.75rem] font-bold leading-[1.05] sm:text-4xl ${tone.title}`}>{t.title}</span>
                <span className={`mb-8 mt-3 block max-w-[24ch] text-base leading-snug ${tone.text}`}>{t.text}</span>
                <span className={`mt-auto inline-flex items-center gap-3 font-heading font-bold ${tone.title}`}>
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform group-hover:rotate-45 ${tone.arrow}`}>
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {t.cta}
                </span>
              </span>
              <Illustration name={t.tool} className={`w-20 shrink-0 self-center min-[400px]:w-28 sm:w-44 ${tone.art}`} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
