import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ToolCard } from "@/content/patientTools";
import { Illustration } from "./patient-tools/Illustration";

const tones = {
  dentalConcerns: "bg-coral-subtle",
  toothExplorer: "bg-secondary-light",
  treatmentComparison: "bg-mint-subtle",
  aftercare: "bg-[#D6E7FF]",
};

/** The patient tools as big, colorful cards. */
export function ToolShowcase({ tools }: { tools: ToolCard[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {tools.map((t) => (
        <li key={t.tool}>
          <Link href={t.href} className={`group flex h-full flex-col rounded-[2rem] p-6 transition-transform hover:-translate-y-1.5 ${tones[t.tool]}`}>
            <Illustration name={t.tool} className="mx-auto w-40" />
            <span className="mt-5 block font-heading text-[1.4rem] font-extrabold leading-tight text-primary-dark">{t.title}</span>
            <span className="mb-6 mt-2 block text-base leading-snug text-charcoal-muted">{t.text}</span>
            <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 font-heading text-[15px] font-extrabold text-primary">
              {t.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
