/**
 * Recovery dates and stages. Dates are handled as calendar days (YYYY-MM-DD) counted in
 * UTC, so daylight saving changes and time zones can't add or lose a day.
 * The day of the procedure is Day 0.
 */
import { isRealDate } from "./review.mjs";

const DAY_MS = 86_400_000;

/**
 * Today's date where the patient is.
 * @param {Date} [now]
 */
export function localDate(now = new Date()) {
  const pad = (/** @type {number} */ n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * @param {string} date
 * @param {number} days
 */
export function addDays(date, days) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

/**
 * Days since the procedure (0 on the day itself), or null when the date is missing,
 * isn't a real date, or is in the future.
 * @param {string} procedureDate
 * @param {string} today
 * @returns {number | null}
 */
export function recoveryDay(procedureDate, today) {
  if (!isRealDate(procedureDate) || !isRealDate(today)) return null;
  const days = Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${procedureDate}T00:00:00Z`)) / DAY_MS);
  return days < 0 ? null : days;
}

/**
 * @typedef {{ startDay: number, endDay: number | null }} StageRange
 */

/**
 * The stage covering a day. Days after the last stage stay on the last stage.
 * @param {StageRange[]} stages
 * @param {number} day
 */
export function stageIndexForDay(stages, day) {
  const index = stages.findIndex((s) => day >= s.startDay && (s.endDay === null || day <= s.endDay));
  return index === -1 ? stages.length - 1 : index;
}

/**
 * True once the guide's last stage is over. Guides that end with an open stage never end.
 * @param {StageRange[]} stages
 * @param {number} day
 */
export function guideIsOver(stages, day) {
  const end = stages[stages.length - 1]?.endDay ?? null;
  return end !== null && day > end;
}

/**
 * Stages must start on Day 0 and follow each other without gaps or overlaps. Only the
 * last one may be open-ended. Returns the first problem, or null.
 * @param {StageRange[]} stages
 * @returns {string | null}
 */
export function stageProblem(stages) {
  if (!stages.length) return "at least one recovery stage";
  let next = 0;
  for (const [i, stage] of stages.entries()) {
    if (stage.startDay !== next) return `stage ${i + 1} to start on day ${next}, not day ${stage.startDay}`;
    if (stage.endDay === null) {
      if (i < stages.length - 1) return `stage ${i + 1} to have a last day, because another stage follows it`;
      return null;
    }
    if (stage.endDay < stage.startDay) return `stage ${i + 1} to end on or after day ${stage.startDay}`;
    next = stage.endDay + 1;
  }
  return null;
}

/** @param {StageRange} stage */
export function stageDays({ startDay, endDay }) {
  if (endDay === null) return `Day ${startDay} onward`;
  return startDay === endDay ? `Day ${startDay}` : `Days ${startDay}–${endDay}`;
}
