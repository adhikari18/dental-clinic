"use client";

import { useSearchParams } from "next/navigation";
import { ArrowLeftRight, Info, Plus, X } from "lucide-react";
import { MAX_TREATMENTS, parseSelection, SELECTION_PARAM, selectionQuery } from "@/lib/patient-tools/comparison.mjs";
import { pt } from "../patientToolsTheme";
import { MainDifferences, ComparisonTable, type ComparedTreatment } from "./ComparisonTable";
import { ProcedureSteps } from "./ProcedureSteps";
import { TreatmentPicker } from "./TreatmentPicker";

/** Lets visitors build a comparison. The address holds the treatments, so it can be shared. */
export function ComparisonTool({ treatments }: { treatments: ComparedTreatment[] }) {
  const params = useSearchParams();
  const selected = parseSelection(
    params.get(SELECTION_PARAM),
    treatments.map((t) => t.slug)
  );
  const chosen = selected.map((slug) => treatments.find((t) => t.slug === slug)!);
  const free = treatments.filter((t) => !selected.includes(t.slug));
  const update = (slugs: string[]) => window.history.pushState(null, "", `${window.location.pathname}${selectionQuery(slugs)}`);
  const replaceAt = (index: number, slug: string) => update(selected.map((s, i) => (i === index ? slug : s)));
  const swap = (index: number) => {
    const next = [...selected];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    update(next);
  };

  const situations = [...new Set(chosen.map((t) => t.situation))];
  const suggestions = [...new Set(chosen.flatMap((t) => t.compareWith))].filter((slug) => free.some((t) => t.slug === slug)).slice(0, 4);
  // With one treatment or none chosen, there is always a second field to fill.
  const slots = Math.max(2, selected.length);

  return (
    <div>
      <div className={`pt-no-print p-5 sm:p-7 ${pt.panel}`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          {Array.from({ length: slots }, (_, i) => {
            const current = chosen[i];
            return (
              <div key={i} className="contents">
                <div className="min-w-0 flex-1">
                  <div className="flex items-end gap-2">
                    <div className="min-w-0 flex-1">
                      <TreatmentPicker
                        label={`Treatment ${i + 1}`}
                        options={current ? [current, ...free] : free}
                        value={current}
                        onChange={(slug) => (current ? replaceAt(i, slug) : update([...selected, slug]))}
                      />
                    </div>
                    {current && (
                      <button type="button" onClick={() => update(selected.filter((s) => s !== current.slug))} aria-label={`Remove ${current.name}`} className="flex h-12 w-11 shrink-0 items-center justify-center text-charcoal-muted hover:text-primary">
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
                {i < chosen.length - 1 && (
                  <button type="button" onClick={() => swap(i)} aria-label={`Swap ${chosen[i].name} and ${chosen[i + 1].name}`} className={`flex h-12 w-12 shrink-0 items-center justify-center self-center lg:self-auto ${pt.chip}`}>
                    <ArrowLeftRight className="h-5 w-5 rotate-90 lg:rotate-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
          {selected.length === 2 && selected.length < MAX_TREATMENTS && (
            <div className="min-w-0 flex-1">
              <TreatmentPicker label="Add a third (optional)" options={free} onChange={(slug) => update([...selected, slug])} />
            </div>
          )}
        </div>

        {suggestions.length > 0 && selected.length < MAX_TREATMENTS && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[15px] text-charcoal-muted">Often compared with:</span>
            {suggestions.map((slug) => {
              const t = treatments.find((x) => x.slug === slug)!;
              return (
                <button key={slug} type="button" onClick={() => update([...selected, slug])} className={`inline-flex min-h-[44px] items-center gap-1.5 px-4 text-[15px] font-semibold ${pt.chip}`}>
                  <Plus className="h-4 w-4" aria-hidden="true" /> {t.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {chosen.length > 1 ? (
        <div className="pt-enter mt-8" key={selected.join()}>
          {situations.length > 1 && (
            <p className={`mb-6 flex items-start gap-3 p-5 text-base leading-relaxed ${pt.contact}`}>
              <Info className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                These treatments are for different situations ({situations.map((s) => s.toLowerCase()).join("; ")}), so one may not replace another. Your dentist can explain which ones apply to you.
              </span>
            </p>
          )}
          <MainDifferences treatments={chosen} />
          <ProcedureSteps treatments={chosen} />
          <ComparisonTable treatments={chosen} title={chosen.map((t) => t.name).join(" vs. ")} />
        </div>
      ) : (
        <p className="mt-6 text-base text-charcoal-muted" role="status">
          {chosen.length ? "Choose one more treatment to see them side by side." : "Choose two or three treatments to see them side by side."}
        </p>
      )}
    </div>
  );
}
