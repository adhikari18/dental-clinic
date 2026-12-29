"use client";

import { useRef, type KeyboardEvent } from "react";
import { neighbour } from "@/lib/patient-tools/teeth.mjs";
import { CHART, CHART_ARCHES, CHART_TEETH, RIDGE_WIDTH } from "@/lib/patient-tools/toothGeometry.mjs";

export type ArchView = "full" | "upper" | "lower";

interface Props {
  view: ArchView;
  /** Tooth numbers to highlight. */
  highlighted: number[];
  gumsSelected: boolean;
  showNumbers: boolean;
  /** The tooth reached with the Tab key; arrow keys move from there. */
  focusTooth: number;
  onFocusTooth: (number: number) => void;
  onSelect: (number: number) => void;
}

/** Both arches seen from the chewing side. Every tooth is its own button. */
export function DentalChart({ view, highlighted, gumsSelected, showNumbers, focusTooth, onFocusTooth, onSelect }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const arches = CHART_ARCHES.filter((a) => view === "full" || a.arch === view);
  const teeth = CHART_TEETH.filter((t) => view === "full" || t.arch === view);
  const tabStop = teeth.some((t) => t.number === focusTooth) ? focusTooth : teeth[0].number;

  const onKeyDown = (event: KeyboardEvent, number: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(number);
      return;
    }
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const next = neighbour(number, event.key);
    if (!teeth.some((t) => t.number === next)) return;
    onFocusTooth(next);
    svg.current?.querySelector<SVGGElement>(`[data-tooth="${next}"]`)?.focus();
  };

  return (
    <svg
      ref={svg}
      viewBox={view === "full" ? `0 0 ${CHART.width} ${CHART.height}` : arches[0].viewBox}
      role="group"
      aria-label={`${view === "full" ? "Upper and lower teeth" : view === "upper" ? "Upper teeth" : "Lower teeth"}. Use the arrow keys to move between teeth, and Enter to select one.`}
      className="block h-auto w-full select-none"
    >
      <defs>
        <radialGradient id="pt-ivory" cx=".44" cy=".4" r=".72">
          <stop offset="0" stopColor="#FFFEFA" />
          <stop offset=".6" stopColor="#F9F1E0" />
          <stop offset="1" stopColor="#E2D0AF" />
        </radialGradient>
        <radialGradient id="pt-cusp">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pt-inner-upper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EFB9B1" />
          <stop offset=".7" stopColor="#F3C8C0" />
          <stop offset="1" stopColor="#F3C8C0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pt-inner-lower" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E3A29B" />
          <stop offset=".7" stopColor="#E8ADA6" />
          <stop offset="1" stopColor="#E8ADA6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pt-tongue" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E58F8B" />
          <stop offset="1" stopColor="#EFAEA8" />
        </linearGradient>
      </defs>

      <g aria-hidden="true">
        {arches.map((a) => (
          <g key={a.arch}>
            <path d={a.inner} fill={`url(#pt-inner-${a.arch})`} />
            {a.arch === "upper" ? (
              <g fill="none" stroke="#DB968F" strokeLinecap="round" strokeWidth="2.5" opacity=".75">
                <path d="M290 122V300" />
                {[0, 1, 2].map((i) => (
                  <path
                    key={i}
                    d={`M280 ${146 + i * 21}C${258 - i * 7} ${138 + i * 21} ${240 - i * 11} ${148 + i * 22} ${222 - i * 15} ${146 + i * 25}M300 ${146 + i * 21}C${322 + i * 7} ${138 + i * 21} ${340 + i * 11} ${148 + i * 22} ${358 + i * 15} ${146 + i * 25}`}
                  />
                ))}
              </g>
            ) : (
              <g>
                <path d="M182 462C186 446 226 438 290 438 354 438 394 446 398 462 404 552 360 668 290 668 220 668 176 552 182 462Z" fill="url(#pt-tongue)" stroke="#D37F7B" strokeWidth="1.5" />
                <path d="M290 458C287 520 287 580 290 632" fill="none" stroke="#CC7672" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
              </g>
            )}
            <path d={a.ridge} fill="none" stroke="#D98983" strokeWidth={RIDGE_WIDTH + 3} strokeLinecap="round" />
            <path d={a.ridge} fill="none" stroke={gumsSelected ? "#EE8F8B" : "#EBA8A1"} strokeWidth={RIDGE_WIDTH} strokeLinecap="round" />
            {gumsSelected && (
              <path d={a.ridge} fill="none" stroke="var(--pt-ink)" strokeWidth={RIDGE_WIDTH + 8} strokeLinecap="round" opacity=".18" />
            )}
          </g>
        ))}
        {teeth.map((t) => (
          <path key={t.number} d={t.collar} fill="#CF7D78" opacity=".6" />
        ))}
      </g>

      {teeth.map((t) => {
        const on = highlighted.includes(t.number);
        return (
          <g
            key={t.number}
            data-tooth={t.number}
            role="button"
            tabIndex={t.number === tabStop ? 0 : -1}
            aria-pressed={on}
            aria-label={`Tooth ${t.number}, ${t.name}`}
            className="pt-tooth"
            onClick={() => {
              onFocusTooth(t.number);
              onSelect(t.number);
            }}
            onKeyDown={(e) => onKeyDown(e, t.number)}
          >
            <g className="pt-tooth-focus" opacity="0" aria-hidden="true">
              <path d={t.collar} fill="none" stroke="#fff" strokeWidth="9" strokeLinejoin="round" />
              <path d={t.collar} fill="none" stroke="var(--pt-ink)" strokeWidth="5" strokeLinejoin="round" />
            </g>
            {/* Invisible margin, so small teeth are easier to tap. */}
            <path d={t.collar} fill="transparent" stroke="transparent" strokeWidth="8" />
            <path d={t.outline} fill="url(#pt-ivory)" />
            <g aria-hidden="true">
              {t.cusps.map((c) => (
                <circle key={`${c.cx}-${c.cy}`} cx={c.cx} cy={c.cy} r={c.r} fill="url(#pt-cusp)" />
              ))}
              {t.grooves.map((d) => (
                <path key={d} d={d} fill="none" stroke="#AC9063" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
              ))}
              {on && <path d={t.outline} fill="var(--pt-accent-soft)" opacity=".62" />}
            </g>
            <path className="pt-tooth-outline" d={t.outline} fill="none" stroke={on ? "var(--pt-ink)" : "#BDA277"} strokeWidth={on ? 4 : 1.3} strokeLinejoin="round" />
            {(showNumbers || on) && (
              <g aria-hidden="true">
                {on && <circle cx={t.labelX} cy={t.labelY} r="13" fill="var(--pt-ink)" />}
                <text x={t.labelX} y={t.labelY} dy=".35em" textAnchor="middle" fontSize="15" fontWeight="600" fill={on ? "#fff" : "var(--pt-ink)"}>
                  {t.number}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
