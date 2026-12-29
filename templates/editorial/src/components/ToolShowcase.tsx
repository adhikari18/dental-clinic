import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ToolCard } from "@/content/patientTools";
import { Illustration } from "./patient-tools/Illustration";

/** The patient tools as a ruled index. */
export function ToolShowcase({ tools }: { tools: ToolCard[] }) {
  return (
    <ul className="grid border-t border-primary/25 md:grid-cols-2 md:gap-x-16">
      {tools.map((t) => (
        <li key={t.tool} className="border-b border-surface-sand">
          <Link href={t.href} className="group flex h-full items-center gap-6 py-8 sm:gap-8">
            <Illustration name={t.tool} className="w-24 shrink-0 sm:w-32" />
            <span className="min-w-0">
              <span className="block font-heading text-2xl font-semibold leading-tight text-primary sm:text-[1.75rem]">{t.title}</span>
              <span className="mt-2 block text-lg leading-snug text-charcoal-muted">{t.text}</span>
              <span className="mt-4 inline-flex items-center gap-2 font-medium text-primary underline underline-offset-4">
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
