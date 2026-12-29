/**
 * Publishing rules for clinical content. Plain JavaScript with no dependencies so the
 * templates, the tests and the aftercare card generator all apply the same rules.
 *
 *   draft      written, not yet checked by a dentist
 *   reviewed   checked by a dentist, not yet live
 *   published  checked by a dentist and live
 *
 * The reviewer's name and date are optional. Pages show "Reviewed by" only when both are filled in.
 *
 * Only `published` content ever reaches a production build.
 */

export const REVIEW_STATUSES = /** @type {const} */ (["draft", "reviewed", "published"]);

/**
 * @typedef {"draft" | "reviewed" | "published"} ReviewStatus
 * @typedef {{
 *   status: ReviewStatus,
 *   reviewerName?: string,
 *   reviewerCredentials?: string,
 *   lastReviewed?: string,
 *   sourceNotes?: string,
 *   openItems: string[],
 * }} Review
 */

/**
 * Drafts show while developing, and in builds that ask for them (pull request previews).
 * @param {Record<string, string | undefined>} env
 */
export function draftsVisible(env) {
  return env.NODE_ENV === "development" || env.PATIENT_TOOLS_PREVIEW === "true";
}

/** @param {string} value */
export function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Square brackets mark template placeholders such as "[Dental Clinic Name]". */
export const hasPlaceholder = (/** @type {string | undefined} */ value) => !value || /\[[^\]]*\]/.test(value);

/**
 * Everything that stops this content from holding its current status. Empty when it is fine.
 * @param {Review} review
 * @param {Date} [now]
 * @returns {string[]}
 */
export function reviewProblems(review, now = new Date()) {
  if (review.status === "draft") return [];
  const problems = [];
  if (review.reviewerName && hasPlaceholder(review.reviewerName)) problems.push("a real reviewer name, or none");
  if (review.lastReviewed && !isRealDate(review.lastReviewed)) {
    problems.push("a real review date, or none");
  } else if (review.lastReviewed && Date.parse(`${review.lastReviewed}T00:00:00Z`) > now.getTime() + 86_400_000) {
    problems.push("a review date that is not in the future");
  }
  if (review.openItems.length) problems.push(`no open items (${review.openItems.length} left)`);
  return problems;
}

/**
 * @param {Review} review
 * @param {boolean} showDrafts
 */
export const isVisible = (review, showDrafts) => showDrafts || review.status === "published";
