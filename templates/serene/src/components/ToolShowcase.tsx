import Link from "next/link";
import type { ToolCard } from "@/content/patientTools";
import { Illustration } from "./patient-tools/Illustration";

/** The patient tools under arches, like the template's photography. */
export function ToolShowcase({ tools }: { tools: ToolCard[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-8 gap-y-14">
      {tools.map((t) => (
        <li key={t.tool} className="w-full max-w-[17rem] sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)]">
          <Link href={t.href} className="group flex h-full flex-col items-center text-center">
            <span className="flex aspect-[4/5] w-full items-end justify-center rounded-arch border border-secondary-light bg-secondary-subtle px-6 pb-10 transition-colors group-hover:border-secondary">
              <Illustration name={t.tool} className="w-full" />
            </span>
            <span className="mt-7 block font-heading text-[1.65rem] leading-tight text-primary">{t.title}</span>
            <span className="mb-5 mt-2 block text-base leading-relaxed text-charcoal-muted">{t.text}</span>
            <span className="mt-auto border-b border-secondary pb-1 text-[13px] uppercase tracking-[0.18em] text-primary group-hover:text-secondary-dark">{t.cta}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
