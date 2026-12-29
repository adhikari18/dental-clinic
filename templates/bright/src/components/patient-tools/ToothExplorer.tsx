"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight, ChevronDown, Hash, Minus, Plus } from "lucide-react";
import type { ExplorerArea, ExplorerTopic, PageLink, ToothType } from "@/content/patientTools/types";
import { TEETH, toothByNumber, type ToothRegion } from "@/lib/patient-tools/teeth.mjs";
import { pt } from "../patientToolsTheme";
import { DentalChart, type ArchView } from "./DentalChart";
import { setHandoff } from "./handoff";
import { PlainLinks } from "./ToolLinks";
import { InsideTooth, ToothSideView } from "./ToothDrawings";

export type TopicWithLinks = Omit<ExplorerTopic, "relatedServiceSlugs" | "relatedArticleSlugs"> & { services: PageLink[]; articles: PageLink[] };

interface Props {
  toothTypes: Record<ToothType, TopicWithLinks>;
  regions: Record<"gums" | "jaw", TopicWithLinks>;
  layers: { id: string; title: string; text: string }[];
  experiences: { label: string; concern: string; areas: ExplorerArea[] }[];
}

type Selection =
  | { kind: "tooth"; number: number }
  | { kind: "area"; id: ToothRegion }
  | { kind: "gums" }
  | { kind: "jaw" }
  | { kind: "unsure" };

const AREAS: { id: ToothRegion; label: string }[] = [
  { id: "upper-right", label: "Upper right" },
  { id: "upper-front", label: "Upper front" },
  { id: "upper-left", label: "Upper left" },
  { id: "lower-right", label: "Lower right" },
  { id: "lower-front", label: "Lower front" },
  { id: "lower-left", label: "Lower left" },
];
const VIEWS: { id: ArchView; label: string }[] = [
  { id: "full", label: "Full mouth" },
  { id: "upper", label: "Upper" },
  { id: "lower", label: "Lower" },
];
const ZOOMS = [1, 1.5, 2, 2.5];

const describe = (s: Selection): string => {
  if (s.kind === "tooth") return `${toothByNumber(s.number)!.name}, tooth ${s.number}`;
  if (s.kind === "area") return `${AREAS.find((a) => a.id === s.id)!.label} teeth`;
  return s.kind === "gums" ? "Gums" : s.kind === "jaw" ? "Jaw and jaw joint" : "Not sure which tooth";
};

export function ToothExplorer({ toothTypes, regions, layers, experiences }: Props) {
  const router = useRouter();
  const [selection, setSelection] = useState<Selection | null>(null);
  const [view, setView] = useState<ArchView>("full");
  const [showNumbers, setShowNumbers] = useState(true);
  const [zoom, setZoom] = useState(0);
  const [focusTooth, setFocusTooth] = useState(8);
  const scroller = useRef<HTMLDivElement>(null);

  const highlighted =
    selection?.kind === "tooth"
      ? [selection.number]
      : selection?.kind === "area"
        ? TEETH.filter((t) => t.region === selection.id).map((t) => t.number)
        : [];

  // Keep the middle of the chart, or the selected tooth, in view while zooming.
  useEffect(() => {
    const box = scroller.current;
    if (!box) return;
    const tooth = box.querySelector('[data-tooth][aria-pressed="true"]')?.getBoundingClientRect();
    const frame = box.getBoundingClientRect();
    if (tooth) {
      box.scrollLeft += tooth.left + tooth.width / 2 - (frame.left + frame.width / 2);
      box.scrollTop += tooth.top + tooth.height / 2 - (frame.top + frame.height / 2);
    } else {
      box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    }
    // Only when the size of the chart changes, not on each selection.
  }, [zoom, view]);

  const select = (next: Selection) => {
    setSelection(next);
    if (next.kind === "tooth" && view !== "full") setView(toothByNumber(next.number)!.arch);
    if (next.kind === "area" && view !== "full") setView(next.id.startsWith("upper") ? "upper" : "lower");
  };

  const openConcern = (concern: string) => {
    if (!selection) return;
    const where =
      selection.kind === "tooth" ? toothByNumber(selection.number)!.region : selection.kind === "area" ? selection.id : selection.kind === "unsure" ? undefined : selection.kind;
    setHandoff({ concern, where, place: selection.kind === "unsure" ? undefined : describe(selection) });
    router.push("/patient-tools/dental-concerns");
  };

  const chip = "inline-flex min-h-[44px] items-center gap-2 px-4 text-[15px] font-semibold transition-colors";

  return (
    <div className="space-y-14">
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Diagram */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Which teeth to show" className="flex gap-2">
              {VIEWS.map((v) => (
                <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)} className={`${chip} ${view === v.id ? pt.chipOn : pt.chip}`}>
                  {v.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" aria-pressed={showNumbers} onClick={() => setShowNumbers(!showNumbers)} className={`${chip} ${showNumbers ? pt.chipOn : pt.chip}`}>
                <Hash className="h-4 w-4" aria-hidden="true" /> Numbers
              </button>
              <button type="button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)} className={`${chip} !px-3 ${pt.chip} disabled:opacity-40`}>
                <Minus className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Zoom in" disabled={zoom === ZOOMS.length - 1} onClick={() => setZoom(zoom + 1)} className={`${chip} !px-3 ${pt.chip} disabled:opacity-40`}>
                <Plus className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={`mt-4 p-3 sm:p-5 ${pt.panel}`}>
            <p className="flex justify-between text-sm font-semibold text-charcoal-muted">
              <span>Your right</span>
              <span>Your left</span>
            </p>
            <div ref={scroller} className="mx-auto max-h-[80vh] max-w-[520px] overflow-auto overscroll-contain" style={zoom ? undefined : { maxHeight: "none" }}>
              <div style={{ width: `${ZOOMS[zoom] * 100}%` }}>
                <DentalChart
                  view={view}
                  highlighted={highlighted}
                  gumsSelected={selection?.kind === "gums"}
                  showNumbers={showNumbers}
                  focusTooth={focusTooth}
                  onFocusTooth={setFocusTooth}
                  onSelect={(number) => select({ kind: "tooth", number })}
                />
              </div>
            </div>
            <p className="mt-3 text-center text-sm text-charcoal-muted">
              Shown the way your dentist sees you, face to face. Numbers follow the Universal Numbering System.
            </p>
          </div>

          <p role="status" className="sr-only">
            {selection ? `Selected: ${describe(selection)}` : ""}
          </p>
          {selection && (
            <a href="#tooth-details" className={`mt-3 flex min-h-[52px] items-center justify-between gap-3 px-5 lg:hidden ${pt.optionOn}`}>
              <span className="font-semibold text-primary">{describe(selection)}</span>
              <span className="flex shrink-0 items-center gap-1 text-[15px] text-primary underline underline-offset-4">
                Details <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          )}

          <div className="mt-6">
            <h2 className="font-heading text-lg font-semibold">Not sure which tooth?</h2>
            <p className="text-base text-charcoal-muted">Pick an area instead.</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {AREAS.map((a) => {
                const on = selection?.kind === "area" && selection.id === a.id;
                return (
                  <button key={a.id} type="button" aria-pressed={on} onClick={() => select({ kind: "area", id: a.id })} className={`min-h-[48px] px-2 text-[15px] font-semibold text-primary ${on ? pt.optionOn : pt.option}`}>
                    {a.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["gums", "jaw", "unsure"] as const).map((kind) => (
                <button key={kind} type="button" aria-pressed={selection?.kind === kind} onClick={() => select({ kind })} className={`min-h-[48px] px-2 text-[15px] font-semibold text-primary ${selection?.kind === kind ? pt.optionOn : pt.option}`}>
                  {kind === "gums" ? "Gums" : kind === "jaw" ? "Jaw" : "I can't tell"}
                </button>
              ))}
            </div>
          </div>

          <details className="group mt-6">
            <summary className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-medium text-primary underline underline-offset-4">
              Choose from a list of all 32 teeth
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            {(["upper", "lower"] as const).map((arch) => (
              <div key={arch} className="mt-4">
                <h3 className="font-heading text-base font-semibold">{arch === "upper" ? "Upper teeth" : "Lower teeth"}</h3>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {TEETH.filter((t) => t.arch === arch).map((t) => {
                    const on = selection?.kind === "tooth" && selection.number === t.number;
                    return (
                      <li key={t.number}>
                        <button type="button" aria-pressed={on} onClick={() => select({ kind: "tooth", number: t.number })} className={`flex min-h-[44px] w-full items-center gap-3 px-3 py-2 text-left text-[15px] leading-snug text-charcoal ${on ? pt.optionOn : pt.option}`}>
                          <span className="w-6 shrink-0 text-right font-semibold text-primary">{t.number}</span>
                          {t.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </details>
        </div>

        {/* Details */}
        <div id="tooth-details" className="scroll-mt-[var(--pt-sticky-top)] lg:sticky lg:top-[var(--pt-sticky-top)] lg:col-span-6">
          <Details key={selection ? JSON.stringify(selection) : "none"} selection={selection} toothTypes={toothTypes} regions={regions} experiences={experiences} onExperience={openConcern} />
        </div>
      </div>

      <Layers layers={layers} />
    </div>
  );
}

function Details({
  selection,
  toothTypes,
  regions,
  experiences,
  onExperience,
}: {
  selection: Selection | null;
  toothTypes: Props["toothTypes"];
  regions: Props["regions"];
  experiences: Props["experiences"];
  onExperience: (concern: string) => void;
}) {
  if (!selection) {
    return (
      <div className={`${pt.panel} p-7 sm:p-9`}>
        <h2 className={pt.h2}>Select a tooth to begin</h2>
        <p className="mt-3 text-lg leading-relaxed text-charcoal-muted">Every tooth has a job. Find out what each one does, what can go wrong, and how we look after it.</p>
        <ul className="mt-7 grid grid-cols-5 gap-2 text-center">
          {(Object.keys(toothTypes) as ToothType[]).map((type) => (
            <li key={type}>
              <ToothSideView type={type} arch="lower" className="mx-auto h-24 sm:h-28" />
              <span className="mt-2 block text-[13px] font-semibold leading-tight text-primary sm:text-sm">{toothTypes[type].title}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const tooth = selection.kind === "tooth" ? toothByNumber(selection.number)! : null;
  const topic = tooth ? toothTypes[tooth.type] : selection.kind === "gums" || selection.kind === "jaw" ? regions[selection.kind] : null;
  const area: ExplorerArea = selection.kind === "gums" || selection.kind === "jaw" ? selection.kind : "teeth";
  const choices = experiences.filter((e) => e.areas.includes(area) || selection.kind === "unsure");
  const inArea = selection.kind === "area" ? TEETH.filter((t) => t.region === selection.id) : [];

  return (
    <div className={`pt-enter ${pt.panel} p-6 sm:p-8`}>
      <div className="flex items-start gap-5">
        {tooth && <ToothSideView type={tooth.type} arch={tooth.arch} className="h-36 shrink-0" />}
        <div className="min-w-0">
          {tooth && <p className={pt.label}>Tooth {tooth.number}</p>}
          <h2 className={`${tooth ? "mt-1" : ""} ${pt.h2}`}>{tooth ? tooth.name : describe(selection)}</h2>
          {tooth && (
            <p className="mt-2 text-base text-charcoal-muted">
              {tooth.arch === "upper" ? "Upper" : "Lower"} arch, on your {tooth.side}.{" "}
              {tooth.position === 1 ? "Right next to the middle." : `${ordinal(tooth.position)} from the middle.`}
            </p>
          )}
          {inArea.length > 0 && <p className="mt-2 text-base text-charcoal-muted">Includes teeth {listNumbers(inArea.map((t) => t.number))}.</p>}
          {selection.kind === "unsure" && <p className="mt-2 text-lg leading-relaxed text-charcoal-muted">That&apos;s fine. Tell us what you notice, and we&apos;ll find the source together.</p>}
        </div>
      </div>

      {topic && (
        <>
          <p className="mt-5 text-lg leading-relaxed text-charcoal">{topic.role}</p>
          <p className="mt-2 text-base leading-relaxed text-charcoal-muted">{topic.notice}</p>
          <h3 className={`mt-6 ${pt.h3}`}>Common concerns</h3>
          <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-base text-charcoal sm:grid-cols-2">
            {topic.commonConcerns.map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {c}
              </li>
            ))}
          </ul>
        </>
      )}

      {choices.length > 0 && (
        <div className={`mt-7 p-5 sm:p-6 ${pt.care}`}>
          <h3 className={pt.h3}>What are you experiencing here?</h3>
          <p className="mt-1 text-[15px] text-charcoal-muted">We&apos;ll ask a few short questions to help you prepare for a visit.</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {choices.map((e) => (
              <li key={e.concern}>
                <button type="button" onClick={() => onExperience(e.concern)} className={`flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-2 text-left text-base font-semibold text-primary ${pt.option}`}>
                  {e.label} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {topic && topic.services.length + topic.articles.length > 0 && (
        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          {topic.services.length > 0 && (
            <div>
              <h3 className="mb-1 font-heading text-base font-semibold">Related treatments</h3>
              <PlainLinks links={topic.services} />
            </div>
          )}
          {topic.articles.length > 0 && (
            <div>
              <h3 className="mb-1 font-heading text-base font-semibold">Keep reading</h3>
              <PlainLinks links={topic.articles} />
            </div>
          )}
        </div>
      )}
      <div className="mt-7 border-t border-surface-sand pt-5">
        <Link href="/book-appointment" className={pt.link}>
          Book a visit to have it checked
        </Link>
      </div>
    </div>
  );
}

const ordinal = (n: number) => `${n}${n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;
const listNumbers = (numbers: number[]) => `${Math.min(...numbers)} to ${Math.max(...numbers)}`;

function Layers({ layers }: { layers: Props["layers"] }) {
  const [active, setActive] = useState(layers[0]?.id ?? "");
  if (!layers.length) return null;
  return (
    <section aria-labelledby="layers-heading" className="border-t border-surface-sand pt-12">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <InsideTooth active={active} className="mx-auto w-full max-w-[340px]" />
        </div>
        <div className="lg:col-span-7">
          <h2 id="layers-heading" className={pt.h2}>
            What&apos;s inside a tooth?
          </h2>
          <ul className="mt-6 space-y-2">
            {layers.map((l) => {
              const on = l.id === active;
              return (
                <li key={l.id}>
                  <button type="button" aria-pressed={on} onClick={() => setActive(l.id)} className={`block min-h-[52px] w-full px-5 py-3 text-left ${on ? pt.optionOn : pt.option}`}>
                    <span className="block font-heading text-lg font-semibold text-primary">{l.title}</span>
                    <span className="block text-base leading-relaxed text-charcoal">{l.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
