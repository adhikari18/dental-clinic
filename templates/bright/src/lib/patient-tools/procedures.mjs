/**
 * The drawings that show how treatments work, and the scenes each one can show, in order.
 * The drawings are in components/patient-tools/ProcedureDrawing.tsx. The captions are in each
 * treatment's JSON file, so a dentist reviews them with the rest of the treatment.
 *
 * A treatment can leave scenes out, but can't reorder them or mix two drawings. A single
 * scene is a still drawing with no controls.
 *
 * Plain JavaScript so the tests can check the content and the CMS against it.
 */
export const PROCEDURES = {
  implant: { view: "Cutaway view", scenes: ["implant-plan", "implant-post", "implant-heal", "implant-crown"] },
  bridge: { view: "Cutaway view", scenes: ["bridge-gap", "bridge-shape", "bridge-temporary", "bridge-final"] },
  partial: { view: "Cutaway view", scenes: ["partial-gap", "partial-impression", "partial-fit", "partial-remove"] },
  denture: { view: "Cutaway view", scenes: ["denture-impression", "denture-preview", "denture-fit", "denture-remove"] },
  rootCanal: { view: "Cutaway view", scenes: ["root-canal-start", "root-canal-clean", "root-canal-seal", "root-canal-crown"] },
  extraction: { view: "Cutaway view", scenes: ["extraction-scan", "extraction-remove", "extraction-gap", "extraction-replace"] },
  crown: { view: "Cutaway view", scenes: ["crown-damage", "crown-shape", "crown-temporary", "crown-final"] },
  filling: { view: "Cutaway view", scenes: ["filling-decay", "filling-clean", "filling-layers", "filling-done"] },
  veneer: { view: "One tooth from the side", scenes: ["veneer-plan", "veneer-shape", "veneer-bond"] },
  bonding: { view: "One tooth from the side", scenes: ["bonding-match", "bonding-layers", "bonding-polish"] },
  aligners: { view: "Front view", scenes: ["aligners-scan", "aligners-tray", "aligners-move", "aligners-retainer"] },
  braces: { view: "Front view", scenes: ["braces-plan", "braces-fit", "braces-adjust", "braces-retainer"] },
  whiteningOffice: { view: "Front view", scenes: ["whitening-office-protect", "whitening-office-gel", "whitening-office-finish"] },
  whiteningTrays: { view: "Front view", scenes: ["whitening-trays-scan", "whitening-trays-made", "whitening-trays-wear"] },
  whiteningStrips: { view: "Front view", scenes: ["whitening-strips-place", "whitening-strips-wear", "whitening-strips-remove"] },
  miniImplant: { view: "Cutaway view", scenes: ["mini-implant-plan", "mini-implant-posts", "mini-implant-attach"] },
  manualBrush: { view: "Front view", scenes: ["manual-brush-place", "manual-brush-move"] },
  electricBrush: { view: "Front view", scenes: ["electric-brush-place", "electric-brush-move"] },
};

/** @typedef {keyof typeof PROCEDURES} ProcedureName */

const names = /** @type {ProcedureName[]} */ (Object.keys(PROCEDURES));

/**
 * The drawing a scene belongs to.
 * @param {string} scene
 */
export const procedureFor = (scene) => names.find((name) => PROCEDURES[name].scenes.includes(scene));

/**
 * What is wrong with a treatment's list of scenes, if anything.
 * @param {string[]} scenes
 * @returns {string | undefined}
 */
export function sceneProblem(scenes) {
  if (!scenes.length) return undefined;
  const unknown = scenes.find((scene) => !procedureFor(scene));
  if (unknown !== undefined) return `drawings that exist, not "${unknown}"`;
  const name = /** @type {ProcedureName} */ (procedureFor(scenes[0]));
  const order = scenes.map((scene) => PROCEDURES[name].scenes.indexOf(scene));
  if (order.includes(-1)) return `drawings of the same treatment as "${scenes[0]}"`;
  if (order.some((n, i) => i > 0 && n <= order[i - 1])) return `each drawing once, in this order: ${PROCEDURES[name].scenes.join(", ")}`;
  return undefined;
}
