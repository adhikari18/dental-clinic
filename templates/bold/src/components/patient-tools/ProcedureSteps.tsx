"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import type { Treatment } from "@/content/patientTools/types";
import { PROCEDURES, procedureFor } from "@/lib/patient-tools/procedures.mjs";
import { pt } from "../patientToolsTheme";
import { ProcedureDrawing } from "./ProcedureDrawing";

type Illustrated = Pick<Treatment, "slug" | "name" | "steps">;

/** Long enough to read the caption and watch the change. */
const SECONDS_PER_STEP = 5;

function Card({ treatment, playing, setPlaying }: { treatment: Illustrated; playing: boolean; setPlaying: (on: boolean) => void }) {
  const { name, steps } = treatment;
  const [index, setIndex] = useState(0);
  const last = index === steps.length - 1;
  const drawing = procedureFor(steps[index].scene);

  useEffect(() => {
    if (!playing) return;
    if (last) return setPlaying(false);
    const timer = setTimeout(() => setIndex(index + 1), SECONDS_PER_STEP * 1000);
    return () => clearTimeout(timer);
    // setPlaying is new on every render of the parent, and must not restart the timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, index, last]);

  const go = (to: number) => {
    setPlaying(false);
    if (steps[to]) setIndex(to);
  };
  const play = () => {
    if (playing) return setPlaying(false);
    // Move at once, so it's clear the button worked.
    setIndex(last ? 0 : index + 1);
    setPlaying(true);
  };
  const PlayIcon = playing ? Pause : last ? RotateCcw : Play;
  const playLabel = playing ? "Pause" : last ? "Replay" : "Play";
  const step = `flex h-12 w-12 shrink-0 items-center justify-center aria-disabled:opacity-40 ${pt.chip}`;

  return (
    <div className={`flex h-full flex-col overflow-hidden ${pt.panel}`} role="group" aria-label={`How it works: ${name}`}>
      <div className="relative bg-[var(--pt-wash)] px-3 pb-3 pt-10">
        {drawing && <p className="absolute left-5 top-3 text-sm text-charcoal">{PROCEDURES[drawing].view}</p>}
        <ProcedureDrawing scene={steps[index].scene} className="mx-auto block w-full max-w-[340px]" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className={pt.h3}>{name}</h3>
        {steps.length > 1 && (
          <>
            <p className="mt-2 text-[15px] font-semibold text-charcoal-muted">
              Step {index + 1} of {steps.length}
            </p>
            {/* One bar per step. While playing, the current bar fills until the next step. */}
            <div aria-hidden="true" className="mb-2 mt-2 flex gap-1.5">
              {steps.map((s, i) => (
                <span key={s.scene} className="relative h-1.5 flex-1 overflow-hidden rounded-full">
                  <span className="absolute inset-0 bg-[var(--pt-ink)] opacity-20" />
                  {i <= index && (
                    <span
                      className={`absolute inset-0 bg-[var(--pt-ink)] ${playing && i === index ? "pt-step-fill" : ""}`}
                      style={{ animationDuration: `${SECONDS_PER_STEP}s` }}
                    />
                  )}
                </span>
              ))}
            </div>
          </>
        )}
        {/* Every caption takes up the same space, so the buttons stay put as steps change. */}
        <div className="mt-1 grid flex-1">
          {steps.map((s) => (
            <p key={s.scene} aria-hidden="true" className="invisible col-start-1 row-start-1 text-base leading-relaxed">
              {s.caption}
            </p>
          ))}
          <p role="status" className="col-start-1 row-start-1 text-base leading-relaxed text-charcoal">
            {steps[index].caption}
          </p>
        </div>
        {steps.length > 1 && (
          <div className="mt-5 flex gap-2">
            <button type="button" aria-label="Previous step" aria-disabled={index === 0} onClick={() => go(index - 1)} className={step}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={play} className={`inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 px-4 text-base font-semibold ${playing ? pt.chipOn : pt.chip}`}>
              <PlayIcon className="h-5 w-5" aria-hidden="true" /> {playLabel}
            </button>
            <button type="button" aria-label="Next step" aria-disabled={last} onClick={() => go(index + 1)} className={step}>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * How each compared treatment works, step by step. Nothing moves until the visitor asks for
 * it, and only one drawing plays at a time. Phones show one treatment at a time.
 */
export function ProcedureSteps({ treatments }: { treatments: Illustrated[] }) {
  const illustrated = treatments.filter((t) => t.steps.length > 0);
  const [playing, setPlaying] = useState("");
  const [onPhone, setOnPhone] = useState(0);
  if (!illustrated.length) return null;

  return (
    <section aria-labelledby="how-each-works" className="pt-no-print mb-12">
      <h2 id="how-each-works" className={pt.h2}>
        See how each one works
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-charcoal-muted">
        Simplified drawings, not to scale. Tinted parts are added by treatment.
      </p>
      {illustrated.length > 1 && (
        <div role="group" aria-label="Choose a drawing" className="mt-5 flex flex-wrap gap-2 md:hidden">
          {illustrated.map((t, i) => (
            <button
              key={t.slug}
              type="button"
              aria-pressed={i === onPhone}
              onClick={() => {
                setPlaying("");
                setOnPhone(i);
              }}
              className={`min-h-[44px] px-4 text-[15px] font-semibold ${i === onPhone ? pt.chipOn : pt.chip}`}
            >
              {t.name}
            </button>
          ))}
        </div>
      )}
      <ul className={`mt-5 grid gap-5 ${illustrated.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {illustrated.map((t, i) => (
          <li key={t.slug} className={i === onPhone ? "" : "hidden md:block"}>
            <Card treatment={t} playing={playing === t.slug} setPlaying={(on) => setPlaying(on ? t.slug : "")} />
          </li>
        ))}
      </ul>
    </section>
  );
}
