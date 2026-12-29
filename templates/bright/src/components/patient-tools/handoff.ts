import type { Answers } from "@/lib/patient-tools/navigator.mjs";

/**
 * Passes what a visitor picked in the Tooth Explorer to the Dental Concern Navigator, and
 * brings their answers back if they open a related page and return. It lives only in this
 * tab's memory: never in the address, in storage or on a server. Reloading clears it.
 */
export interface Handoff {
  concern?: string;
  /** An answer to the "where" question. */
  where?: string;
  /** What was selected, in words, such as "Upper left first molar (tooth 14)". */
  place?: string;
}

export type NavigatorView = { kind: "start" } | { kind: "question"; id: string } | { kind: "urgent"; after: string } | { kind: "summary" };

export interface NavigatorSession {
  concern: string | null;
  answers: Answers;
  place: string;
  trail: NavigatorView[];
  index: number;
}

let handoff: Handoff | null = null;
let session: NavigatorSession | null = null;

export const setHandoff = (value: Handoff | null) => void (handoff = value);
export const getHandoff = () => handoff;
export const saveSession = (value: NavigatorSession | null) => void (session = value);
export const getSession = () => session;
