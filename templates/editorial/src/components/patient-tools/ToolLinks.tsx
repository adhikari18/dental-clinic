import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PageLink, ToolLink } from "@/content/patientTools/types";
import { pt } from "../patientToolsTheme";
import { Illustration } from "./Illustration";

/** Links from treatment pages, articles and the FAQ into the patient tools. */
export function ToolLinks({ links }: { links: ToolLink[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={`group flex h-full items-center gap-4 p-4 ${pt.option}`}>
            <Illustration name={l.tool} className="w-16 shrink-0" />
            <span className="min-w-0">
              <span className="block font-heading text-base font-semibold leading-snug text-primary group-hover:underline">{l.title}</span>
              <span className="mt-0.5 block text-sm leading-snug text-charcoal-muted">{l.text}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Beside a treatment's overview, for people who haven't decided yet. */
export function CompareOptions({ links }: { links: PageLink[] }) {
  if (!links.length) return null;
  return (
    <div className={`flex items-center gap-5 p-5 ${pt.inset}`}>
      <Illustration name="treatmentComparison" className="hidden w-20 shrink-0 sm:block" />
      <div>
        <p className="font-heading text-lg font-semibold text-primary">Still deciding? Compare your options</p>
        <div className="mt-1">
          <PlainLinks links={links} />
        </div>
      </div>
    </div>
  );
}

export function PlainLinks({ links }: { links: PageLink[] }) {
  return (
    <ul className="space-y-1">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={`inline-flex min-h-[36px] items-start gap-2 py-1 leading-snug ${pt.link}`}>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            {l.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
