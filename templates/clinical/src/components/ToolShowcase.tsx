import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ToolCard } from "@/content/patientTools";
import { Illustration } from "./patient-tools/Illustration";

/** The patient tools as one structured panel. */
export function ToolShowcase({ tools }: { tools: ToolCard[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-surface-sand bg-surface-sand shadow-card md:grid-cols-2">
      {tools.map((t) => (
        <li key={t.tool} className="bg-white">
          <Link href={t.href} className="group flex h-full items-stretch transition-colors hover:bg-secondary-subtle">
            <span className="flex w-28 shrink-0 items-center justify-center bg-secondary-subtle p-3 sm:w-44 sm:p-6">
              <Illustration name={t.tool} className="w-full" />
            </span>
            <span className="flex flex-col p-5 sm:p-7">
              <span className="block font-heading text-xl font-bold leading-tight text-primary">{t.title}</span>
              <span className="mb-4 mt-1.5 block text-base leading-snug text-charcoal-muted">{t.text}</span>
              <span className="mt-auto inline-flex items-center gap-2 font-heading text-[15px] font-bold text-secondary-dark">
                {t.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
