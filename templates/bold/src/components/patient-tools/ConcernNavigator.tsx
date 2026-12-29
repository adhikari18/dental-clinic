"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MapPin, RotateCcw, TriangleAlert } from "lucide-react";
import type { ClinicContact, NavigatorQuestion, PageLink, Step, UrgentGuidance } from "@/content/patientTools/types";
import { nextStep, relevantAnswers, visibleSteps, type Answers } from "@/lib/patient-tools/navigator.mjs";
import { pt } from "../patientToolsTheme";
import { getHandoff, getSession, saveSession, setHandoff, type NavigatorSession, type NavigatorView } from "./handoff";
import { Illustration } from "./Illustration";
import { PrintButton } from "./PageActions";
import { PlainLinks } from "./ToolLinks";
import { CallButton, UrgentDetails } from "./UrgentHelp";

export interface NavigatorConcern {
  slug: string;
  title: string;
  cardText: string;
  illustration: string;
  steps: Step[];
  summary: string;
  explanations: { title: string; text: string }[];
  examine: string[];
  nextSteps: string[];
  questionsToAsk: string[];
  services: PageLink[];
  comparisons: PageLink[];
  articles: PageLink[];
  reviewedBy?: string;
}

interface Props {
  concerns: NavigatorConcern[];
  questions: NavigatorQuestion[];
  urgent: UrgentGuidance;
  contact: ClinicContact;
}

const START: NavigatorSession = { concern: null, answers: {}, place: "", trail: [{ kind: "start" }], index: 0 };
const DEPTH = "ptStep";

export function ConcernNavigator({ concerns, questions, urgent, contact }: Props) {
  const [state, setState] = useState<NavigatorSession>(START);
  const stateRef = useRef(state);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const toolRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const update = useCallback((next: NavigatorSession) => {
    moved.current = true;
    stateRef.current = next;
    // Kept in memory so the browser's Back button can return here from a related page.
    saveSession(next.concern ? next : null);
    setState(next);
  }, []);

  /** Moves forward and adds a browser history entry, so the browser's Back button goes back one question. */
  const go = useCallback(
    (view: NavigatorView, changes: Partial<NavigatorSession> = {}) => {
      const s = stateRef.current;
      const index = s.index + 1;
      window.history.pushState({ [DEPTH]: index }, "");
      update({ ...s, ...changes, trail: [...s.trail.slice(0, index), view], index });
    },
    [update]
  );

  const choose = useCallback(
    (slug: string, answers: Answers = {}, place = "") => {
      const concern = concerns.find((c) => c.slug === slug);
      if (!concern) return;
      const first = nextStep(concern.steps, answers, null);
      go(first ? { kind: "question", id: first } : { kind: "summary" }, { concern: slug, answers, place });
    },
    [concerns, go]
  );

  useEffect(() => {
    const depth = () => Number(window.history.state?.[DEPTH]) || 0;
    const onPopState = () => {
      const s = stateRef.current;
      update({ ...s, index: Math.min(depth(), s.trail.length - 1) });
    };
    window.addEventListener("popstate", onPopState);

    const passed = getHandoff();
    const saved = getSession();
    if (passed) {
      setHandoff(null);
      const answers: Answers = passed.where ? { where: [passed.where] } : {};
      if (passed.concern) choose(passed.concern, answers, passed.place);
      else update({ ...START, answers, place: passed.place ?? "" });
    } else if (saved && depth() > 0) {
      update({ ...saved, index: Math.min(depth(), saved.trail.length - 1) });
    }
    return () => window.removeEventListener("popstate", onPopState);
  }, [choose, update]);

  const view = state.trail[state.index] ?? START.trail[0];
  const viewKey = view.kind === "question" ? view.id : view.kind;

  // Move focus to the new heading so keyboard and screen reader users follow along.
  useEffect(() => {
    if (!moved.current) return;
    const tool = toolRef.current;
    if (tool && (tool.getBoundingClientRect().top < 0 || tool.getBoundingClientRect().top > window.innerHeight * 0.6)) {
      tool.scrollIntoView({ block: "start" });
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [viewKey, state.index]);

  const concern = concerns.find((c) => c.slug === state.concern);
  const restart = () => {
    const { index } = stateRef.current;
    update({ ...START, trail: stateRef.current.trail.slice(0, 1) });
    if (index > 0) window.history.go(-index);
  };

  // A place picked in the Tooth Explorer still counts when starting again. Earlier answers don't.
  const carried: Answers = state.place && state.answers.where ? { where: state.answers.where } : {};

  if (!concern || view.kind === "start") {
    return (
      <div ref={toolRef} className="pt-no-print scroll-mt-[var(--pt-sticky-top)]">
        <h2 ref={headingRef} tabIndex={-1} className={`${pt.h2} outline-none`}>
          What&apos;s bothering you?
        </h2>
        <p className="mt-3 text-lg text-charcoal-muted">Pick the closest match. You can go back at any time.</p>
        {state.place && <Place text={state.place} />}
        <ul className={`mt-8 ${pt.concernGrid}`}>
          {concerns.map((c) => (
            <li key={c.slug} className="flex">
              <button type="button" onClick={() => choose(c.slug, carried, state.place)} className={`group w-full ${pt.concernCard}`}>
                <Illustration name={c.illustration} className={pt.concernArt} />
                <span className="block">
                  <span className={`block ${pt.concernTitle}`}>{c.title}</span>
                  <span className={`block ${pt.concernText}`}>{c.cardText}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const steps = visibleSteps(concern.steps, state.answers);
  const question = (id: string) => questions.find((q) => q.id === id);
  const advance = (from: string, answers: Answers) => {
    const next = nextStep(concern.steps, answers, from);
    go(next ? { kind: "question", id: next } : { kind: "summary" }, { answers });
  };
  const answer = (id: string, chosen: string[]) => {
    const answers = relevantAnswers(concern.steps, { ...state.answers, [id]: chosen });
    const urgentChoice = question(id)?.options.some((o) => chosen.includes(o.id) && o.urgent);
    if (urgentChoice) go({ kind: "urgent", after: id }, { answers });
    else advance(id, answers);
  };
  const levels = steps.flatMap(({ question: id }) =>
    (question(id)?.options ?? []).filter((o) => state.answers[id]?.includes(o.id)).map((o) => o.urgent)
  );
  const level = levels.includes("emergency") ? "emergency" : levels.includes("call") ? "call" : null;

  const position = view.kind === "question" ? steps.findIndex((s) => s.question === view.id) : steps.length;
  const progress = view.kind === "summary" ? 100 : Math.round((Math.max(0, position) / steps.length) * 100);

  return (
    <div ref={toolRef} className="scroll-mt-[var(--pt-sticky-top)]">
      <div className="pt-no-print">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="flex items-center gap-3">
            <Illustration name={concern.illustration} className="w-14 shrink-0" />
            <span className="font-heading text-lg font-semibold text-primary">{concern.title}</span>
          </p>
          <div className="flex gap-5">
            <button type="button" onClick={() => window.history.back()} className={pt.quiet}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </button>
            <button type="button" onClick={restart} className={pt.quiet}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start over
            </button>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-valuetext={view.kind === "question" ? `Question ${position + 1} of ${steps.length}` : view.kind === "summary" ? "Finished" : undefined}
          className={`mt-4 ${pt.track}`}
        >
          <div className={`transition-[width] duration-500 ${pt.fill}`} style={{ width: `${Math.max(4, progress)}%` }} />
        </div>
      </div>

      <div key={`${viewKey}-${state.index}`} className="pt-enter mt-8">
        {view.kind === "question" && (
          <Question
            question={question(view.id)!}
            count={`Question ${position + 1} of ${steps.length}`}
            selected={state.answers[view.id] ?? []}
            headingRef={headingRef}
            onAnswer={(chosen) => answer(view.id, chosen)}
          />
        )}

        {view.kind === "urgent" && (
          <div className={`${pt.emergency} p-6 sm:p-8`} role="region" aria-labelledby="urgent-now">
            <h2 id="urgent-now" ref={headingRef} tabIndex={-1} className="flex items-start gap-3 font-heading text-2xl font-semibold !text-red-950 outline-none sm:text-3xl">
              <TriangleAlert className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
              {level === "emergency" ? urgent.emergency.heading : urgent.callNow.heading}
            </h2>
            <p className="mt-3 text-lg leading-relaxed">
              {level === "emergency"
                ? "What you've told us can be an emergency. Please don't wait to finish these questions."
                : "What you've told us should be seen soon. Please call instead of booking online."}
            </p>
            <div className="mt-5">
              <CallButton contact={contact} />
            </div>
            <div className="mt-7 border-t border-red-700/30 pt-6">
              <UrgentDetails guidance={urgent} contact={contact} />
            </div>
            <button
              type="button"
              onClick={() => advance(view.after, state.answers)}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold underline underline-offset-4"
            >
              Continue to the next step <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {view.kind === "summary" && (
          <Summary concern={concern} state={state} questions={questions} steps={steps} level={level} urgent={urgent} contact={contact} headingRef={headingRef} />
        )}
      </div>

      {view.kind === "question" && (
        <div className="pt-no-print mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-surface-sand pt-5 text-base text-charcoal-muted">
          <span>Rather talk to someone?</span>
          <a href={contact.phoneHref} className={pt.link}>
            Call {contact.phoneDisplay}
          </a>
          <Link href="/book-appointment" className={pt.link}>
            Book a visit
          </Link>
        </div>
      )}
    </div>
  );
}

const Place = ({ text }: { text: string }) => (
  <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-secondary-subtle px-4 py-2 text-base text-primary">
    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {text}
  </p>
);

function Question({
  question,
  count,
  selected,
  headingRef,
  onAnswer,
}: {
  question: NavigatorQuestion;
  count: string;
  selected: string[];
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onAnswer: (chosen: string[]) => void;
}) {
  const [chosen, setChosen] = useState(selected);
  const toggle = (id: string) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div role="group" aria-labelledby="navigator-question" aria-describedby={question.help ? "navigator-help" : undefined}>
      <p className={pt.label}>{count}</p>
      <h2 id="navigator-question" ref={headingRef} tabIndex={-1} className={`mt-2 ${pt.h2} outline-none`}>
        {question.prompt}
      </h2>
      {question.help && (
        <p id="navigator-help" className="mt-2 text-lg text-charcoal-muted">
          {question.help}
        </p>
      )}
      <ul className="mt-7 grid gap-3 sm:grid-cols-2">
        {question.options.map((o) => {
          const on = chosen.includes(o.id);
          return (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => (question.multiple ? toggle(o.id) : onAnswer([o.id]))}
                className={`flex min-h-[64px] w-full items-center gap-4 px-5 py-4 text-left text-lg leading-snug text-charcoal transition-colors ${on ? pt.optionOn : pt.option}`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 ${question.multiple ? "rounded-md" : "rounded-full"} ${on ? "border-primary bg-primary text-white" : "border-charcoal-subtle bg-white"}`}
                >
                  {on && <Check className="h-4 w-4" strokeWidth={3} />}
                </span>
                {o.label}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        {question.multiple && (
          <button type="button" disabled={!chosen.length} onClick={() => onAnswer(chosen)} className={`${pt.primary} disabled:cursor-not-allowed disabled:opacity-50`}>
            Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button type="button" onClick={() => onAnswer([])} className={pt.quiet}>
          I&apos;m not sure, skip this
        </button>
      </div>
    </div>
  );
}

function Summary({
  concern,
  state,
  questions,
  steps,
  level,
  urgent,
  contact,
  headingRef,
}: {
  concern: NavigatorConcern;
  state: NavigatorSession;
  questions: NavigatorQuestion[];
  steps: Step[];
  level: "emergency" | "call" | null;
  urgent: UrgentGuidance;
  contact: ClinicContact;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const answered = steps.map(({ question: id }) => {
    const q = questions.find((x) => x.id === id)!;
    const labels = q.options.filter((o) => state.answers[id]?.includes(o.id)).map((o) => o.label);
    return { id, prompt: q.prompt, answer: id === "where" && state.place ? state.place : labels.join("; ") || "Not sure" };
  });
  const block = `${pt.panel} p-6 sm:p-7`;

  return (
    <>
      <div className="pt-no-print">
        <p className={pt.label}>Your summary</p>
        <h2 ref={headingRef} tabIndex={-1} className={`mt-2 ${pt.h2} outline-none`}>
          {concern.title}
        </h2>
        <p className="mt-4 max-w-3xl text-xl leading-relaxed text-charcoal">{concern.summary}</p>

        {level === "emergency" && (
          <div className={`${pt.emergency} mt-7 p-6`}>
            <h3 className="flex items-start gap-3 font-heading text-xl font-semibold !text-red-950">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              {urgent.emergency.heading}
            </h3>
            <p className="mt-2 text-base">Based on one of your answers, please don&apos;t wait for an online booking.</p>
            <div className="mt-4">
              <CallButton contact={contact} />
            </div>
          </div>
        )}

        <div className="mt-9 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {concern.explanations.length > 0 && (
              <section className={block}>
                <h3 className={pt.h3}>What could be behind it</h3>
                <p className="mt-1 text-[15px] text-charcoal-muted">
                  General possibilities, in no particular order. Only an exam can tell you the cause.
                </p>
                <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {concern.explanations.map((e) => (
                    <div key={e.title}>
                      <dt className="font-heading text-base font-semibold text-primary">{e.title}</dt>
                      <dd className="mt-1 text-base leading-relaxed text-charcoal">{e.text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            <div className="grid gap-6 sm:grid-cols-2">
              <section className={block}>
                <h3 className={pt.h3}>What a dentist may check</h3>
                <Bullets items={concern.examine} />
              </section>
              <section className={block}>
                <h3 className={pt.h3}>Questions you could ask</h3>
                <Bullets items={concern.questionsToAsk} />
              </section>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <section className={`${pt.care} p-6 sm:p-7`}>
              <h3 className={pt.h3}>What to do next</h3>
              {level === "call" && (
                <p className="mt-3 text-base font-semibold leading-relaxed">Based on your answers, please call us soon rather than booking online.</p>
              )}
              <Bullets items={concern.nextSteps} />
              <div className="mt-6 grid gap-3">
                {!level && (
                  <Link href="/book-appointment" className={pt.primary}>
                    Book an appointment
                  </Link>
                )}
                <a href={contact.phoneHref} className={level ? pt.primary : pt.secondary}>
                  Call {contact.phoneDisplay}
                </a>
              </div>
            </section>
            {concern.services.length + concern.comparisons.length > 0 && (
              <section className={block}>
                <h3 className={`mb-3 ${pt.h3}`}>Related treatments</h3>
                <PlainLinks links={[...concern.services, ...concern.comparisons]} />
              </section>
            )}
            {concern.articles.length > 0 && (
              <section className={block}>
                <h3 className={`mb-3 ${pt.h3}`}>Keep reading</h3>
                <PlainLinks links={concern.articles} />
              </section>
            )}
          </div>
        </div>

        <section className={`mt-6 ${block}`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className={pt.h3}>Your answers</h3>
              <p className="mt-1 text-[15px] text-charcoal-muted">They stay in this tab, and they&apos;re gone when you close or refresh it. Print a copy to bring with you.</p>
            </div>
            <PrintButton label="Print my summary" />
          </div>
          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {answered.map((a) => (
              <div key={a.id}>
                <dt className="text-[15px] text-charcoal-muted">{a.prompt}</dt>
                <dd className="text-base font-semibold text-charcoal">{a.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
        {concern.reviewedBy && <p className="mt-6 text-sm text-charcoal-muted">{concern.reviewedBy}</p>}
      </div>

      <div className="pt-print-only" data-print-summary>
        <p>{contact.name}</p>
        <h1 style={{ fontSize: "20pt", fontWeight: 600, margin: "4pt 0 12pt" }}>Notes for my visit: {concern.title}</h1>
        <h2 style={{ fontSize: "13pt", fontWeight: 600 }}>What I&apos;ve noticed</h2>
        <table style={{ width: "100%", margin: "6pt 0 14pt", borderCollapse: "collapse" }}>
          <tbody>
            {answered.map((a) => (
              <tr key={a.id} style={{ borderBottom: "1px solid #999" }}>
                <th scope="row" style={{ textAlign: "left", fontWeight: 400, padding: "5pt 12pt 5pt 0", width: "50%" }}>{a.prompt}</th>
                <td style={{ fontWeight: 600, padding: "5pt 0" }}>{a.answer}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 style={{ fontSize: "13pt", fontWeight: 600 }}>Questions to ask</h2>
        <ul style={{ margin: "6pt 0 14pt", paddingLeft: "16pt", listStyle: "disc" }}>
          {concern.questionsToAsk.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <h2 style={{ fontSize: "13pt", fontWeight: 600 }}>My notes</h2>
        {[1, 2, 3, 4].map((n) => (
          <div key={n} style={{ borderBottom: "1px solid #999", height: "24pt" }} />
        ))}
        <p style={{ marginTop: "14pt" }}>
          Clinic: {contact.phoneDisplay}. After hours: {contact.afterHoursDisplay}. This is a list of what I noticed, not a diagnosis.
        </p>
        <p style={{ marginTop: "6pt" }}>{urgent.banner}</p>
      </div>
    </>
  );
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-charcoal">
    {items.map((i) => (
      <li key={i} className="flex gap-3">
        <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
        <span>{i}</span>
      </li>
    ))}
  </ul>
);
