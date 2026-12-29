/**
 * The 32 permanent teeth in the Universal Numbering System: 1 is the upper right third
 * molar, counting across the upper arch to 16 (upper left third molar), then from 17
 * (lower left third molar) back across the lower arch to 32 (lower right third molar).
 * "Left" and "right" are always the patient's own.
 *
 * @typedef {"incisor" | "canine" | "premolar" | "molar" | "wisdom"} ToothType
 * @typedef {"upper-right" | "upper-front" | "upper-left" | "lower-right" | "lower-front" | "lower-left"} ToothRegion
 * @typedef {{ number: number, name: string, type: ToothType, arch: "upper" | "lower", side: "left" | "right", position: number, region: ToothRegion }} Tooth
 */

/** From the middle of the mouth outwards. */
const POSITIONS = /** @type {const} */ ([
  ["central incisor", "incisor"],
  ["lateral incisor", "incisor"],
  ["canine", "canine"],
  ["first premolar", "premolar"],
  ["second premolar", "premolar"],
  ["first molar", "molar"],
  ["second molar", "molar"],
  ["third molar", "wisdom"],
]);

/**
 * @param {number} number
 * @returns {Tooth}
 */
function tooth(number) {
  const arch = number <= 16 ? "upper" : "lower";
  const side = number <= 8 || number >= 25 ? "right" : "left";
  // Steps from the midline: 8 and 9 are the upper central incisors, 24 and 25 the lower ones.
  const position = arch === "upper" ? (side === "right" ? 9 - number : number - 8) : side === "left" ? 25 - number : number - 24;
  const [name, type] = POSITIONS[position - 1];
  const front = position <= 3;
  return {
    number,
    name: `${arch === "upper" ? "Upper" : "Lower"} ${side} ${name}${type === "wisdom" ? " (wisdom tooth)" : ""}`,
    type,
    arch,
    side,
    position,
    region: /** @type {ToothRegion} */ (`${arch}-${front ? "front" : side}`),
  };
}

export const TEETH = Array.from({ length: 32 }, (_, i) => tooth(i + 1));

/** @param {number} number */
export const toothByNumber = (number) => TEETH.find((t) => t.number === number);

/**
 * The tooth an arrow key moves to. Left and right follow the diagram, where the
 * patient's right is on the left. Up and down switch between the arches.
 * @param {number} number
 * @param {string} key
 */
export function neighbour(number, key) {
  const upper = number <= 16;
  if (key === "ArrowLeft") return upper ? Math.max(1, number - 1) : Math.min(32, number + 1);
  if (key === "ArrowRight") return upper ? Math.min(16, number + 1) : Math.max(17, number - 1);
  if (key === "ArrowUp") return upper ? number : 33 - number;
  if (key === "ArrowDown") return upper ? 33 - number : number;
  return number;
}
