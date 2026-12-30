/**
 * Treatment selections in shareable links: ?treatments=dental-implants,dental-bridges
 */

export const MAX_TREATMENTS = 3;
export const SELECTION_PARAM = "treatments";

/**
 * Keeps known treatments, drops repeats and stops at the maximum.
 * @param {string | null | undefined} value
 * @param {string[]} known
 * @returns {string[]}
 */
export function parseSelection(value, known) {
  const slugs = (value ?? "").split(",").map((s) => s.trim());
  return [...new Set(slugs)].filter((s) => known.includes(s)).slice(0, MAX_TREATMENTS);
}

/** @param {string[]} slugs */
export const selectionQuery = (slugs) => (slugs.length ? `?${SELECTION_PARAM}=${slugs.join(",")}` : "");

/**
 * True when the treatments don't all say the same thing in this row.
 * @param {({ headline: string, points: string[] } | undefined)[]} cells
 */
export function rowDiffers(cells) {
  const text = cells.map((c) => (c ? JSON.stringify([c.headline, c.points]).toLowerCase() : ""));
  return new Set(text).size > 1;
}

/** Topics for the short summary, most useful first. */
const SUMMARY_ROWS = /** @type {const} */ (["concerns", "timeline", "recovery", "toothStructure", "durability", "maintenance", "visits"]);

/**
 * Up to five topics where every treatment has a short answer and the answers differ.
 * @param {Partial<Record<string, { headline: string }>>[]} details
 */
export function mainDifferences(details) {
  return SUMMARY_ROWS.filter((row) => {
    const answers = details.map((d) => d[row]?.headline.toLowerCase());
    return answers.every(Boolean) && new Set(answers).size > 1;
  }).slice(0, 5);
}
