"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { COMPARISON_ROWS, type ComparisonCell, type PageLink, type Treatment } from "@/content/patientTools/types";
import { mainDifferences, rowDiffers } from "@/lib/patient-tools/comparison.mjs";
import { pt } from "../patientToolsTheme";
import { PrintButton, ShareButton } from "./PageActions";

export type ComparedTreatment = Pick<Treatment, "slug" | "name" | "situation" | "compareWith" | "steps" | "details"> & { links: PageLink[] };

function Cell({ cell }: { cell?: ComparisonCell }) {
  if (!cell)
    return (
      <p className="text-charcoal-muted">
        <span aria-hidden="true">—</span>
        <span className="sr-only">No information</span>
      </p>
    );
  return (
    <>
      {cell.headline && <p className="font-semibold leading-snug text-charcoal">{cell.headline}</p>}
      {cell.points.length > 0 && (
        <ul className={`space-y-1.5 text-base leading-relaxed text-charcoal ${cell.headline ? "mt-2 !text-charcoal-muted" : ""}`}>
          {cell.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}
      {cell.detail && (
        <details className="group/detail mt-2">
          <summary className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 text-[15px] font-medium text-primary underline underline-offset-4">
            More detail <ChevronDown className="h-4 w-4 transition-transform group-open/detail:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-1 text-[15px] leading-relaxed text-charcoal-muted">{cell.detail}</p>
        </details>
      )}
    </>
  );
}

const Links = ({ links }: { links: PageLink[] }) => (
  <ul className="space-y-1">
    {links.map((l) => (
      <li key={l.href}>
        <Link href={l.href} className={`inline-block py-1 ${pt.link}`}>
          {l.title}
        </Link>
      </li>
    ))}
  </ul>
);

const SUMMARY_LABELS = {
  concerns: "Helps with",
  timeline: "Time needed",
  recovery: "Recovery",
  toothStructure: "Your teeth",
  durability: "Lasts",
  maintenance: "Daily care",
  visits: "Visits",
};

/** The few differences that matter most, in the same words as the full table below it. */
export function MainDifferences({ treatments }: { treatments: Pick<ComparedTreatment, "slug" | "name" | "details">[] }) {
  const rows = mainDifferences(treatments.map((t) => t.details));
  if (!rows.length) return null;
  const three = treatments.length > 2;
  return (
    <section aria-labelledby="main-differences" className="pt-no-print mb-10">
      <h2 id="main-differences" className={pt.h2}>
        The main differences
      </h2>
      <div className={`mt-5 overflow-hidden ${pt.panel}`}>
        <table className={`w-full table-fixed border-collapse text-left leading-snug sm:text-base ${three ? "text-[13px]" : "text-[15px]"}`}>
          <caption className="sr-only">The main differences</caption>
          <thead>
            <tr className={pt.tableHead}>
              <th scope="col" className={`py-3 pl-3 pr-2 sm:w-[19%] sm:pl-5 ${three ? "w-[22%]" : "w-[26%]"}`}>
                <span className="sr-only">Topic</span>
              </th>
              {treatments.map((t) => (
                <th key={t.slug} scope="col" className="py-3 pr-2 align-bottom font-heading font-semibold sm:pr-6 sm:text-lg">
                  {t.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((key) => (
              <tr key={key} className={`align-top last:border-b-0 ${pt.tableRow}`}>
                <th scope="row" className="py-3 pl-3 pr-2 font-semibold text-primary sm:pl-5">
                  {SUMMARY_LABELS[key]}
                </th>
                {treatments.map((t) => (
                  <td key={t.slug} className="py-3 pr-2 text-charcoal [overflow-wrap:break-word] sm:pr-6">
                    {t.details[key]?.headline}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** A table on wide screens and in print, and one block per topic on phones. */
export function ComparisonTable({ treatments, title }: { treatments: ComparedTreatment[]; title: string }) {
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const filled = COMPARISON_ROWS.filter(([key]) => treatments.some((t) => t.details[key]));
  const rows = filled.filter(([key]) => !differencesOnly || rowDiffers(treatments.map((t) => t.details[key])));
  const hidden = filled.length - rows.length;
  const hasLinks = treatments.some((t) => t.links.length);

  return (
    <div>
      <div className="pt-no-print flex flex-wrap items-center justify-between gap-4">
        <button type="button" role="switch" aria-checked={differencesOnly} onClick={() => setDifferencesOnly(!differencesOnly)} className="inline-flex min-h-[48px] items-center gap-3 text-base font-semibold text-primary">
          <span aria-hidden="true" className={`flex h-7 w-12 items-center rounded-full border-2 border-primary p-0.5 transition-colors ${differencesOnly ? "bg-primary" : "bg-white"}`}>
            <span className={`h-5 w-5 rounded-full transition-transform ${differencesOnly ? "translate-x-5 bg-white" : "bg-primary"}`} />
          </span>
          Show differences only
        </button>
        <div className="flex flex-wrap gap-3">
          <ShareButton label="Share" title={title} />
          <PrintButton label="Print" />
        </div>
      </div>
      <p role="status" className="pt-no-print min-h-[1.6em] text-[15px] text-charcoal-muted">
        {differencesOnly && (hidden ? `${hidden} matching ${hidden === 1 ? "row is" : "rows are"} hidden.` : "These treatments differ in every row.")}
      </p>

      {/* Wide screens and print */}
      <div className="mt-4 hidden md:block print:block" data-comparison="table">
        <table className="w-full table-fixed border-collapse text-left align-top">
          <caption className="sr-only">{title}</caption>
          <thead className="sticky top-[var(--pt-sticky-top)] z-10 print:static">
            <tr className={pt.tableHead}>
              <th scope="col" className="w-[19%] py-4 pl-4 pr-4 text-[15px] font-semibold">
                <span className="sr-only">Topic</span>
              </th>
              {treatments.map((t) => (
                <th key={t.slug} scope="col" className="py-4 pr-6 align-bottom font-heading text-xl font-semibold leading-snug">
                  {t.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([key, label]) => (
              <tr key={key} className={`align-top ${pt.tableRow}`}>
                <th scope="row" className="py-5 pl-4 pr-4 text-[15px] font-semibold leading-snug text-primary">
                  {label}
                </th>
                {treatments.map((t) => (
                  <td key={t.slug} className="py-5 pr-6">
                    <Cell cell={t.details[key]} />
                  </td>
                ))}
              </tr>
            ))}
            {hasLinks && (
              <tr className="pt-no-print align-top">
                <th scope="row" className="py-5 pl-4 pr-4 text-[15px] font-semibold text-primary">
                  Learn more
                </th>
                {treatments.map((t) => (
                  <td key={t.slug} className="py-5 pr-6">
                    <Links links={t.links} />
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Phones */}
      <div className="mt-4 space-y-8 md:hidden print:hidden" data-comparison="stacked">
        {rows.map(([key, label]) => (
          <section key={key} aria-labelledby={`row-${key}`}>
            <h3 id={`row-${key}`} className={pt.h3}>
              {label}
            </h3>
            <div className="mt-3 space-y-3">
              {treatments.map((t) => (
                <div key={t.slug} className={`p-5 ${pt.panel}`}>
                  <p className={`mb-1.5 ${pt.label}`}>{t.name}</p>
                  <Cell cell={t.details[key]} />
                </div>
              ))}
            </div>
          </section>
        ))}
        {hasLinks && (
          <section aria-labelledby="row-links">
            <h3 id="row-links" className={pt.h3}>
              Learn more
            </h3>
            <div className="mt-3 space-y-3">
              {treatments.filter((t) => t.links.length).map((t) => (
                <div key={t.slug} className={`p-5 ${pt.panel}`}>
                  <p className={`mb-1 ${pt.label}`}>{t.name}</p>
                  <Links links={t.links} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
