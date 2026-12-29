/**
 * Which questions the Dental Concern Navigator asks. An answer is a list of option ids;
 * an empty list means the visitor skipped the question.
 *
 * @typedef {{ question: string, showWhen?: { question: string, anyOf: string[] } }} Step
 * @typedef {Record<string, string[]>} Answers
 */

/**
 * The steps that apply given the answers so far. A conditional step shows only when the
 * question it depends on applies too and was answered with one of the listed options.
 * @param {Step[]} steps
 * @param {Answers} answers
 */
export function visibleSteps(steps, answers) {
  /** @type {Set<string>} */
  const shown = new Set();
  return steps.filter(({ question, showWhen }) => {
    const applies =
      !showWhen ||
      (shown.has(showWhen.question) && (answers[showWhen.question] ?? []).some((id) => showWhen.anyOf.includes(id)));
    if (applies) shown.add(question);
    return applies;
  });
}

/**
 * Drops answers to questions that no longer apply after an earlier answer changed.
 * @param {Step[]} steps
 * @param {Answers} answers
 * @returns {Answers}
 */
export function relevantAnswers(steps, answers) {
  return Object.fromEntries(
    visibleSteps(steps, answers)
      .filter(({ question }) => question in answers)
      .map(({ question }) => [question, answers[question]])
  );
}

/**
 * The next unanswered step after `from`, or null when only the summary is left.
 * @param {Step[]} steps
 * @param {Answers} answers
 * @param {string | null} from
 */
export function nextStep(steps, answers, from) {
  const shown = visibleSteps(steps, answers);
  const start = from === null ? 0 : shown.findIndex((s) => s.question === from) + 1;
  return shown.slice(start).find((s) => !(s.question in answers))?.question ?? null;
}
