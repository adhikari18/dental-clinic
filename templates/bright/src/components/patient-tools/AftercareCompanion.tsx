"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Ban, CalendarDays, Check, ChevronLeft, ChevronRight, HeartPulse, Info, Phone, Smile, Sparkles, Trash2, Utensils, type LucideIcon } from "lucide-react";
import type { AftercareGuide, ClinicContact, RecoveryStage, UrgentGuidance } from "@/content/patientTools/types";
import { addDays, guideIsOver, localDate, recoveryDay, stageDays, stageIndexForDay } from "@/lib/patient-tools/recovery.mjs";
import { isRealDate } from "@/lib/patient-tools/review.mjs";
import { pt } from "../patientToolsTheme";
import { PrintButton, ShareButton } from "./PageActions";

interface Props {
  guide: Omit<AftercareGuide, "review">;
  /** Show where the dentist still has to add text. */
  urgent: UrgentGuidance;
  contact: ClinicContact;
}

type Checks = Record<string, string[]>;

const SECTIONS: { key: "expect" | "normal" | "eat" | "care" | "hygiene"; title: string; Icon: LucideIcon }[] = [
  { key: "expect", title: "What to expect", Icon: Info },
  { key: "normal", title: "What may be normal", Icon: Smile },
  { key: "eat", title: "Eating and drinking", Icon: Utensils },
  { key: "care", title: "Caring for the area", Icon: HeartPulse },
  { key: "hygiene", title: "Brushing and cleaning", Icon: Sparkles },
];

const shortDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const longDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

/** The dates a stage covers, once the procedure date is known. */
function stageDates(stage: RecoveryStage, procedure: string) {
  const from = shortDate(addDays(procedure, stage.startDay));
  if (stage.endDay === null) return `From ${from}`;
  return stage.endDay === stage.startDay ? from : `${from} – ${shortDate(addDays(procedure, stage.endDay))}`;
}

const storageKey = (slug: string) => `aftercare-progress:${slug}`;

/** Reads saved progress, ignoring anything that isn't in the expected shape. */
function readSaved(slug: string): { procedure: string; checks: Checks } | null {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(storageKey(slug)) ?? "null");
    if (typeof saved !== "object" || saved === null) return null;
    const { procedure, checks } = saved as { procedure?: unknown; checks?: unknown };
    return {
      procedure: typeof procedure === "string" && isRealDate(procedure) ? procedure : "",
      checks: Object.fromEntries(
        Object.entries(typeof checks === "object" && checks !== null ? checks : {}).filter(
          (entry): entry is [string, string[]] => Array.isArray(entry[1]) && entry[1].every((x) => typeof x === "string")
        )
      ),
    };
  } catch {
    return null;
  }
}

export function AftercareCompanion({ guide, urgent, contact }: Props) {
  const { stages } = guide;
  // The date is only known in the browser, so it's set after the page loads.
  const [today, setToday] = useState("");
  const [procedure, setProcedure] = useState("");
  const [picking, setPicking] = useState(false);
  const [mode, setMode] = useState<"ask" | "stage" | "all">("ask");
  const [index, setIndex] = useState(0);
  const [checks, setChecks] = useState<Checks>({});
  const [remember, setRemember] = useState(false);
  const [notice, setNotice] = useState("");
  const stageHeading = useRef<HTMLHeadingElement>(null);
  const stageList = useRef<HTMLOListElement>(null);

  const day = today ? recoveryDay(procedure, today) : null;
  const over = day !== null && guideIsOver(stages, day);
  const todayIndex = day === null || over ? null : stageIndexForDay(stages, day);
  const stage = stages[index];

  useEffect(() => {
    const now = localDate();
    setToday(now);
    const saved = readSaved(guide.slug);
    if (saved) {
      setRemember(true);
      setChecks(saved.checks);
      const savedDay = recoveryDay(saved.procedure, now);
      if (savedDay !== null) {
        setProcedure(saved.procedure);
        setIndex(stageIndexForDay(guide.stages, savedDay));
        setMode("stage");
      }
    }
    // A phone can stay on this page overnight.
    const refresh = () => document.visibilityState === "visible" && setToday(localDate());
    document.addEventListener("visibilitychange", refresh);
    return () => document.removeEventListener("visibilitychange", refresh);
  }, [guide.slug, guide.stages]);

  useEffect(() => {
    if (!remember) return;
    try {
      window.localStorage.setItem(storageKey(guide.slug), JSON.stringify({ procedure, checks }));
    } catch {
      setRemember(false);
      setNotice("This browser is blocking storage, so your progress can't be saved.");
    }
  }, [remember, procedure, checks, guide.slug]);

  useEffect(() => {
    // Scroll the list of stages only, never the page.
    const list = stageList.current;
    const current = list?.querySelector<HTMLElement>('[aria-current="step"]');
    if (list && current) list.scrollLeft = current.offsetLeft - list.offsetLeft - 16;
  }, [index, mode]);

  const start = (date: string) => {
    const newDay = recoveryDay(date, today);
    if (newDay === null) return;
    setProcedure(date);
    setIndex(stageIndexForDay(stages, newDay));
    setMode("stage");
    setPicking(false);
    window.requestAnimationFrame(() => stageHeading.current?.focus());
  };
  const show = (next: number) => {
    setIndex(next);
    setMode("stage");
    window.requestAnimationFrame(() => stageHeading.current?.focus());
  };
  const clearSaved = () => {
    try {
      window.localStorage.removeItem(storageKey(guide.slug));
    } catch {
      // Nothing was saved if storage is blocked.
    }
    setRemember(false);
    setChecks({});
    setProcedure("");
    setMode("ask");
    setIndex(0);
    setNotice("Your saved progress was deleted from this device.");
  };
  const toggleCheck = (item: string) =>
    setChecks((c) => {
      const done = c[stage.label] ?? [];
      return { ...c, [stage.label]: done.includes(item) ? done.filter((x) => x !== item) : [...done, item] };
    });

  const invalidDate = picking && procedure !== "" && today !== "" && recoveryDay(procedure, today) === null;
  const choice = `flex min-h-[56px] items-center justify-center gap-2 px-4 text-center text-base font-semibold text-primary ${pt.option}`;

  return (
    <>
      <div className="pt-no-print">
        {/* When was it? */}
        <section aria-labelledby="when-heading" className={`p-6 sm:p-8 ${pt.panel}`}>
          {mode === "stage" && day !== null ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 id="when-heading" className={pt.h2}>
                  {day === 0 ? "Today is your procedure day" : `Today is Day ${day}`}
                </h2>
                <p className="mt-1 text-lg text-charcoal-muted">Your procedure was on {longDate(procedure)}.</p>
                {over && <p className="mt-2 max-w-2xl text-lg text-charcoal">You&apos;ve reached the end of this guide. If something still doesn&apos;t feel right, call us.</p>}
              </div>
              <button type="button" onClick={() => setMode("ask")} className={pt.quiet}>
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> Change the date
              </button>
            </div>
          ) : (
            <>
              <h2 id="when-heading" className={pt.h2}>
                When was your procedure?
              </h2>
              <p className="mt-2 text-lg text-charcoal-muted">We&apos;ll open the right day for you. The day of your procedure is Day 0.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <button type="button" disabled={!today} onClick={() => start(today)} className={choice}>
                  Today
                </button>
                <button type="button" disabled={!today} onClick={() => start(addDays(today, -1))} className={choice}>
                  Yesterday
                </button>
                <button type="button" aria-expanded={picking} onClick={() => setPicking(!picking)} className={choice}>
                  <CalendarDays className="h-5 w-5" aria-hidden="true" /> Choose a date
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "all"}
                  onClick={() => {
                    setMode(mode === "all" ? "ask" : "all");
                    setPicking(false);
                  }}
                  className={choice}
                >
                  {mode === "all" ? "Show one stage" : "Browse all stages"}
                </button>
              </div>
              {picking && (
                <form
                  className="pt-enter mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
                  onSubmit={(e) => {
                    e.preventDefault();
                    start(procedure);
                  }}
                >
                  <div className="sm:w-64">
                    <label htmlFor="procedure-date" className="mb-1.5 block text-[15px] font-semibold text-primary">
                      Date of your procedure
                    </label>
                    <input
                      id="procedure-date"
                      type="date"
                      required
                      max={today}
                      value={procedure}
                      onChange={(e) => setProcedure(e.target.value)}
                      aria-invalid={invalidDate}
                      aria-describedby={invalidDate ? "procedure-date-error" : undefined}
                      className={pt.field}
                    />
                  </div>
                  <button type="submit" className={pt.primary}>
                    Show my day
                  </button>
                  {invalidDate && (
                    <p id="procedure-date-error" role="alert" className="font-semibold text-red-800">
                      Choose today or an earlier date.
                    </p>
                  )}
                </form>
              )}
            </>
          )}
        </section>

        {/* Stages */}
        <nav aria-label="Recovery stages" className="mt-8">
          <ol ref={stageList} className={`flex overflow-x-auto pb-2 ${pt.stageList}`}>
            {stages.map((s, i) => {
              const on = mode !== "all" && i === index;
              return (
                <li key={s.label} className="shrink-0">
                  <button type="button" aria-current={on ? "step" : undefined} onClick={() => show(i)} className={`min-h-[60px] min-w-[104px] text-left transition-colors ${on ? pt.stageOn : pt.stage}`}>
                    <span className="block whitespace-nowrap font-heading text-base font-semibold">{s.label}</span>
                    <span className="block whitespace-nowrap text-sm">
                      {day !== null ? stageDates(s, procedure) : stageDays(s) !== s.label && stageDays(s)}
                      {i === todayIndex && <strong className="font-semibold"> · Today</strong>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {mode === "all" ? (
              <div className="space-y-12">
                {stages.map((s) => (
                  <section key={s.label} aria-label={s.label}>
                    <StageHeader stage={s} dates={day !== null ? stageDates(s, procedure) : ""} />
                    <StageBody stage={s} />
                  </section>
                ))}
              </div>
            ) : (
              <section key={stage.label} aria-label={stage.label} className="pt-enter">
                <StageHeader stage={stage} dates={day !== null ? stageDates(stage, procedure) : ""} headingRef={stageHeading} />
                {day !== null && index !== todayIndex && todayIndex !== null && (
                  <button type="button" onClick={() => show(todayIndex)} className={`mt-2 ${pt.quiet}`}>
                    Jump to today
                  </button>
                )}
                <StageBody stage={stage} />

                {stage.checklist.length > 0 && (
                  <fieldset className={`mt-6 p-6 ${pt.panel}`}>
                    <legend className="sr-only">Checklist for {stage.label}</legend>
                    <p aria-hidden="true" className={pt.h3}>
                      Your checklist
                    </p>
                    <ul className="mt-3 divide-y divide-surface-sand">
                      {stage.checklist.map((item) => {
                        const done = (checks[stage.label] ?? []).includes(item);
                        return (
                          <li key={item}>
                            <label className="flex min-h-[52px] cursor-pointer items-center gap-4 py-2 text-base text-charcoal">
                              <input type="checkbox" checked={done} onChange={() => toggleCheck(item)} className="peer sr-only" />
                              <span
                                aria-hidden="true"
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary ${done ? "border-primary bg-primary text-white" : "border-charcoal-subtle bg-white"}`}
                              >
                                {done && <Check className="h-5 w-5" strokeWidth={3} />}
                              </span>
                              <span className={done ? "text-charcoal-muted line-through" : ""}>{item}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </fieldset>
                )}

                <div className="mt-6 flex justify-between gap-3">
                  {index > 0 ? (
                    <button type="button" onClick={() => show(index - 1)} className={pt.secondary}>
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" /> {stages[index - 1].label}
                    </button>
                  ) : (
                    <span />
                  )}
                  {index < stages.length - 1 && (
                    <button type="button" onClick={() => show(index + 1)} className={pt.secondary}>
                      {stages[index + 1].label} <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside aria-label="Getting help" className="space-y-5 lg:sticky lg:top-[var(--pt-sticky-top)] lg:col-span-4">
            <section className={`p-6 ${pt.contact}`}>
              <h2 className={`flex items-center gap-2.5 ${pt.h3}`}>
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" /> Call us if
              </h2>
              <List items={[...guide.contactClinic, ...(mode === "all" ? [] : stage.contact)]} />
              <a href={contact.phoneHref} className={`mt-5 w-full ${pt.primary}`}>
                Call {contact.phoneDisplay}
              </a>
              <ContactHours contact={contact} />
            </section>
            <section className={`p-6 ${pt.panel}`}>
              <h2 className={pt.h3}>{urgent.emergency.heading}</h2>
              <p className="mt-2 text-base">if you notice any of these:</p>
              <List items={[...guide.emergencySigns, ...urgent.emergency.signs]} />
            </section>
          </aside>
        </div>

        {/* Saving */}
        <section aria-labelledby="remember-heading" className={`mt-10 p-6 sm:p-7 ${pt.inset}`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <h2 id="remember-heading" className={pt.h3}>
                {remember ? "Your progress is saved on this device" : "Remember my progress on this device?"}
              </h2>
              <p className="mt-1.5 text-base leading-relaxed text-charcoal-muted">
                {remember
                  ? "This browser keeps your procedure date and checklist so you can pick up where you left off. Nothing is sent to us."
                  : "It's off unless you turn it on. This browser would keep your procedure date and checklist, and nothing would be sent to us. Leave it off on a shared device."}
              </p>
            </div>
            {remember ? (
              <button type="button" onClick={clearSaved} className={`shrink-0 ${pt.secondary}`}>
                <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete saved progress
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setNotice("");
                  setRemember(true);
                }}
                className={`shrink-0 ${pt.secondary}`}
              >
                Remember my progress
              </button>
            )}
          </div>
          <p role="status" className={notice ? "mt-3 font-semibold text-primary" : "sr-only"}>
            {notice}
          </p>
        </section>

        <div className="mt-6 flex flex-wrap gap-3">
          <PrintButton />
          <ShareButton label="Share this guide" title={guide.title} />
        </div>
      </div>

      <PrintedGuide guide={guide} urgent={urgent} contact={contact} />
    </>
  );
}

function StageHeader({ stage, dates, headingRef }: { stage: RecoveryStage; dates: string; headingRef?: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <>
      <p className={pt.label}>
        {stage.label}
        {dates && ` · ${dates}`}
      </p>
      <h2 ref={headingRef} tabIndex={-1} className={`mt-2 ${pt.h2} scroll-mt-[var(--pt-sticky-top)] outline-none`}>
        {stage.headline}
      </h2>
    </>
  );
}

function StageBody({ stage }: { stage: RecoveryStage }) {
  return (
    <div className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {SECTIONS.filter(({ key }) => stage[key].length > 0).map(({ key, title, Icon }) => (
          <Advice key={key} title={title} icon={<Icon className="h-5 w-5 shrink-0" aria-hidden="true" />} items={stage[key]} className={key === "care" ? pt.care : pt.panel} />
        ))}
        {stage.avoid.length > 0 && (
          <Advice title="Things to avoid" icon={<Ban className="h-5 w-5 shrink-0" aria-hidden="true" />} items={stage.avoid} className={pt.avoid} />
        )}
      </div>
      {stage.faqs.map((f) => (
        <div key={f.question} className={`p-5 sm:p-6 ${pt.panel}`}>
          <h3 className={pt.h3}>{f.question}</h3>
          <p className="mt-2 text-base leading-relaxed text-charcoal">{f.answer}</p>
        </div>
      ))}
    </div>
  );
}

const Advice = ({ title, icon, items, className }: { title: string; icon: ReactNode; items: string[]; className: string }) => (
  <section className={`p-5 sm:p-6 ${className}`}>
    <h3 className={`flex items-center gap-2.5 ${pt.h3}`}>
      {icon}
      {title}
    </h3>
    <List items={items} />
  </section>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-3 space-y-2 text-base leading-relaxed">
    {items.map((i) => (
      <li key={i} className="flex gap-3">
        <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
        <span>{i}</span>
      </li>
    ))}
  </ul>
);

const ContactHours = ({ contact }: { contact: ClinicContact }) => (
  <div className="mt-5 space-y-3 border-t border-surface-sand pt-4 text-[15px] leading-relaxed">
    <div>
      <p className="font-semibold">Clinic hours</p>
      {contact.hours.map((h) => (
        <p key={h.days} className="text-charcoal-muted">
          {h.days}: {h.hours}
        </p>
      ))}
    </div>
    <div>
      <p className="font-semibold">After hours</p>
      <p>
        <a href={contact.afterHoursHref} className={pt.link}>
          {contact.afterHoursDisplay}
        </a>
      </p>
      <p className="text-charcoal-muted">{contact.afterHoursNote}</p>
    </div>
  </div>
);

/** The whole guide on paper, whichever stage is open on screen. */
function PrintedGuide({ guide, urgent, contact }: Pick<Props, "guide" | "urgent" | "contact">) {
  const heading = { fontSize: "14pt", fontWeight: 600, margin: "14pt 0 4pt" };
  const list = (items: string[]) => (
    <ul style={{ paddingLeft: "16pt", listStyle: "disc", margin: "2pt 0 6pt" }}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
  return (
    <div className="pt-print-only" data-print-guide>
      <p>{guide.intro}</p>
      <h2 style={heading}>{urgent.emergency.heading} if you notice any of these</h2>
      {list([...guide.emergencySigns, ...urgent.emergency.signs])}
      <h2 style={heading}>Call us if</h2>
      {list(guide.contactClinic)}
      <p>
        Clinic: {contact.phoneDisplay}. After hours: {contact.afterHoursDisplay}.
      </p>
      {guide.stages.map((s) => (
        <section key={s.label}>
          <h2 style={heading}>
            {s.label}: {s.headline}
          </h2>
          {[...SECTIONS, { key: "avoid" as const, title: "Things to avoid" }, { key: "contact" as const, title: "Also call us if" }].map(({ key, title }) =>
            s[key].length ? (
              <div key={key}>
                <h3 style={{ fontSize: "11pt", fontWeight: 600 }}>{title}</h3>
                {list(s[key])}
              </div>
            ) : null
          )}
        </section>
      ))}
    </div>
  );
}
