/**
 * Draws the dental chart: a chewing-surface (occlusal) view of both arches, as a dentist
 * sees them with the patient facing the viewer, so the patient's right is on the left.
 *
 * Widths and depths are average crown sizes in millimetres. Each outline is described in
 * the tooth's own frame, where x runs from the side nearest the front of the mouth (-1,
 * mesial) to the back (1, distal) and y from the tongue (-1) to the cheek or lip (1).
 */
import { TEETH } from "./teeth.mjs";

/** @typedef {[number, number]} Point */

const SCALE = 6; // drawing units per millimetre
export const CHART = { width: 580, height: 820 };
const CENTRE_X = CHART.width / 2;
/** Half-width and depth of the ellipse the tooth centres sit on, in millimetres. */
const ARCHES = { upper: { a: 36, b: 48.5, front: 62 }, lower: { a: 34, b: 47, front: CHART.height - 62 } };
const GAP = 0.45;

/** [width, depth] by position from the midline. */
const SIZES = {
  upper: [[8.6, 7.2], [6.7, 6.3], [7.6, 8], [7, 9.1], [6.8, 9.1], [10.2, 11], [9.4, 10.8], [8.4, 9.8]],
  lower: [[5.3, 6], [5.9, 6.4], [6.9, 7.7], [7, 7.8], [7.2, 8.3], [11.2, 10.4], [10.6, 10.1], [9.8, 9.4]],
};

/**
 * Outline, surface lines and cusps for each tooth, by position from the midline.
 * @type {Record<"upper" | "lower", { outline: Point[], grooves: Point[][], cusps: [number, number, number][] }[]>}
 */
const SHAPES = {
  upper: [
    { // central incisor: broad, gently curved front face
      outline: [[-0.97, 0.34], [-0.6, 0.86], [0, 0.98], [0.6, 0.84], [0.97, 0.28], [0.72, -0.4], [0.32, -0.9], [-0.12, -0.98], [-0.6, -0.66], [-0.86, -0.12]],
      grooves: [[[-0.78, 0.36], [-0.3, 0.5], [0.3, 0.5], [0.78, 0.32]], [[-0.4, -0.3], [0, -0.52], [0.36, -0.32]]],
      cusps: [[0, 0.62, 0.5]],
    },
    { // lateral incisor: narrower and rounder
      outline: [[-0.94, 0.26], [-0.6, 0.8], [0, 1], [0.58, 0.8], [0.94, 0.2], [0.76, -0.42], [0.34, -0.94], [-0.16, -0.98], [-0.62, -0.62], [-0.86, -0.12]],
      grooves: [[[-0.72, 0.3], [0, 0.48], [0.72, 0.24]], [[-0.3, -0.36], [0.02, -0.58], [0.32, -0.36]]],
      cusps: [[0, 0.62, 0.46]],
    },
    { // canine: one pointed cusp with ridges running off it
      outline: [[-0.96, 0.06], [-0.62, 0.62], [0, 1], [0.64, 0.6], [0.98, 0], [0.66, -0.6], [0.14, -0.98], [-0.32, -0.92], [-0.74, -0.5]],
      grooves: [[[-0.78, 0.04], [0, 0.26], [0.8, 0]], [[0, 0.26], [0.02, -0.62]], [[0, 0.26], [0, 0.8]]],
      cusps: [[0, 0.3, 0.48]],
    },
    { // first premolar: two cusps, cheek side larger
      outline: [[-0.9, 0.34], [-0.56, 0.86], [0, 1], [0.58, 0.86], [0.92, 0.32], [0.82, -0.34], [0.44, -0.88], [-0.1, -1], [-0.6, -0.78], [-0.82, -0.26]],
      grooves: [[[-0.6, -0.04], [-0.2, 0.04], [0.2, 0.04], [0.6, -0.04]], [[-0.6, -0.04], [-0.72, 0.2]], [[0.6, -0.04], [0.72, 0.2]]],
      cusps: [[0, 0.52, 0.42], [-0.02, -0.52, 0.36]],
    },
    { // second premolar: two cusps close to equal
      outline: [[-0.9, 0.24], [-0.6, 0.82], [0, 0.98], [0.62, 0.82], [0.92, 0.24], [0.86, -0.36], [0.5, -0.88], [-0.06, -1], [-0.58, -0.82], [-0.88, -0.3]],
      grooves: [[[-0.44, 0], [0, 0.04], [0.46, 0]], [[-0.44, 0], [-0.66, 0.22]], [[-0.44, 0], [-0.62, -0.24]], [[0.46, 0], [0.68, 0.22]], [[0.46, 0], [0.64, -0.24]]],
      cusps: [[0, 0.5, 0.4], [0, -0.5, 0.38]],
    },
    { // first molar: rhomboid, four cusps and an oblique ridge
      outline: [[-0.86, 0.66], [-0.42, 0.98], [0.06, 0.88], [0.5, 0.94], [0.92, 0.56], [0.94, -0.1], [0.78, -0.72], [0.36, -0.98], [-0.1, -0.88], [-0.6, -1], [-0.96, -0.56], [-0.94, 0.06]],
      grooves: [[[-0.62, 0.08], [-0.24, 0.02], [0.06, 0.12]], [[0.06, 0.12], [0.08, 0.74]], [[0.24, -0.1], [0.5, -0.36], [0.4, -0.82]], [[0.36, 0.2], [0.68, 0.08]], [[-0.62, 0.08], [-0.76, 0.3]], [[-0.62, 0.08], [-0.78, -0.16]]],
      cusps: [[-0.44, 0.52, 0.34], [0.46, 0.5, 0.32], [-0.4, -0.46, 0.42], [0.64, -0.5, 0.24]],
    },
    { // second molar: narrower towards the tongue
      outline: [[-0.88, 0.6], [-0.44, 0.96], [0.06, 0.88], [0.5, 0.92], [0.9, 0.48], [0.9, -0.16], [0.68, -0.76], [0.24, -0.98], [-0.26, -0.96], [-0.76, -0.8], [-0.96, -0.2]],
      grooves: [[[-0.6, 0.06], [-0.2, 0], [0.1, 0.1]], [[0.1, 0.1], [0.1, 0.72]], [[0.26, -0.12], [0.46, -0.4], [0.34, -0.8]], [[0.36, 0.16], [0.64, 0.06]], [[-0.6, 0.06], [-0.76, 0.26]]],
      cusps: [[-0.42, 0.5, 0.33], [0.44, 0.48, 0.3], [-0.34, -0.46, 0.42], [0.58, -0.48, 0.2]],
    },
    { // third molar: smaller, rounded, three cusps
      outline: [[-0.86, 0.5], [-0.4, 0.94], [0.12, 0.9], [0.66, 0.74], [0.94, 0.16], [0.72, -0.5], [0.28, -0.94], [-0.26, -0.96], [-0.76, -0.62], [-0.96, -0.04]],
      grooves: [[[-0.5, 0.1], [-0.1, -0.02], [0.14, 0.12]], [[0.14, 0.12], [0.16, 0.6]], [[0.14, 0.12], [0.54, -0.06]], [[-0.1, -0.02], [-0.2, -0.3]]],
      cusps: [[-0.4, 0.48, 0.32], [0.46, 0.4, 0.3], [0, -0.48, 0.42]],
    },
  ],
  lower: [
    { // central incisor: the narrowest tooth
      outline: [[-0.94, 0.24], [-0.56, 0.84], [0, 0.98], [0.56, 0.84], [0.94, 0.24], [0.7, -0.46], [0.28, -0.96], [-0.28, -0.96], [-0.7, -0.46]],
      grooves: [[[-0.72, 0.3], [0, 0.42], [0.72, 0.3]]],
      cusps: [[0, 0.58, 0.44]],
    },
    { // lateral incisor: edge twisted slightly
      outline: [[-0.94, 0.32], [-0.52, 0.88], [0.04, 0.98], [0.62, 0.78], [0.96, 0.14], [0.72, -0.5], [0.3, -0.96], [-0.24, -0.96], [-0.7, -0.42]],
      grooves: [[[-0.72, 0.38], [0, 0.44], [0.74, 0.2]]],
      cusps: [[0, 0.58, 0.44]],
    },
    { // canine
      outline: [[-0.92, 0.14], [-0.58, 0.72], [-0.02, 1], [0.6, 0.66], [0.96, 0.04], [0.66, -0.58], [0.2, -0.96], [-0.28, -0.94], [-0.7, -0.5]],
      grooves: [[[-0.74, 0.12], [-0.02, 0.32], [0.76, 0.06]], [[-0.02, 0.32], [0, -0.54]]],
      cusps: [[-0.02, 0.36, 0.44]],
    },
    { // first premolar: large cheek cusp, very small tongue cusp
      outline: [[-0.88, 0.24], [-0.56, 0.82], [0, 1], [0.58, 0.82], [0.94, 0.24], [0.8, -0.42], [0.36, -0.94], [-0.2, -0.96], [-0.68, -0.56]],
      grooves: [[[-0.56, -0.12], [-0.42, -0.32]], [[0.52, -0.14], [0.42, -0.36]], [[-0.02, 0.24], [0, -0.5]]],
      cusps: [[0, 0.3, 0.5], [0, -0.66, 0.2]],
    },
    { // second premolar: three cusps with a Y-shaped groove
      outline: [[-0.92, 0.3], [-0.6, 0.86], [0, 0.98], [0.62, 0.84], [0.94, 0.28], [0.9, -0.4], [0.5, -0.92], [-0.06, -0.94], [-0.6, -0.86], [-0.92, -0.34]],
      grooves: [[[-0.58, 0.04], [-0.1, -0.08], [0.18, -0.08], [0.6, 0.06]], [[0.18, -0.08], [0.24, -0.72]]],
      cusps: [[0, 0.46, 0.42], [-0.36, -0.5, 0.3], [0.56, -0.46, 0.24]],
    },
    { // first molar: five cusps, the widest tooth
      outline: [[-0.94, 0.5], [-0.62, 0.92], [-0.2, 0.86], [0.22, 0.96], [0.66, 0.78], [0.96, 0.24], [0.9, -0.42], [0.54, -0.94], [0, -0.84], [-0.52, -0.96], [-0.92, -0.52]],
      grooves: [[[-0.66, 0], [-0.3, 0.06], [0, -0.04], [0.32, 0.06], [0.66, -0.02]], [[-0.24, 0.05], [-0.22, 0.68]], [[0.32, 0.06], [0.46, 0.62]], [[0, -0.04], [0, -0.68]], [[-0.66, 0], [-0.78, 0.22]], [[-0.66, 0], [-0.78, -0.2]]],
      cusps: [[-0.56, 0.5, 0.27], [0.1, 0.54, 0.28], [0.7, 0.36, 0.2], [-0.48, -0.5, 0.32], [0.46, -0.5, 0.32]],
    },
    { // second molar: four even cusps with a cross-shaped groove
      outline: [[-0.94, 0.48], [-0.56, 0.94], [0, 0.86], [0.56, 0.92], [0.92, 0.46], [0.92, -0.42], [0.54, -0.94], [0, -0.86], [-0.54, -0.94], [-0.92, -0.46]],
      grooves: [[[-0.66, 0], [0, 0.03], [0.66, 0]], [[0, 0.03], [0.02, 0.68]], [[0, 0.03], [0, -0.68]], [[-0.66, 0], [-0.78, 0.22]], [[0.66, 0], [0.78, -0.2]]],
      cusps: [[-0.48, 0.48, 0.32], [0.48, 0.48, 0.31], [-0.48, -0.48, 0.31], [0.48, -0.48, 0.3]],
    },
    { // third molar: rounded, irregular grooves
      outline: [[-0.92, 0.42], [-0.52, 0.92], [0.06, 0.94], [0.62, 0.78], [0.94, 0.2], [0.82, -0.46], [0.36, -0.94], [-0.24, -0.92], [-0.76, -0.68], [-0.96, -0.12]],
      grooves: [[[-0.54, 0.04], [-0.12, -0.06], [0.2, 0.08], [0.56, -0.08]], [[-0.12, -0.06], [-0.24, 0.5]], [[0.2, 0.08], [0.3, 0.54]], [[-0.12, -0.06], [0.02, -0.56]]],
      cusps: [[-0.44, 0.44, 0.3], [0.5, 0.4, 0.27], [-0.44, -0.44, 0.28], [0.4, -0.46, 0.3]],
    },
  ],
};

const round = (/** @type {number} */ n) => Math.round(n * 10) / 10;
const at = (/** @type {Point} */ [x, y]) => `${round(x)} ${round(y)}`;

/**
 * A smooth curve through the points (Catmull-Rom converted to Béziers).
 * @param {Point[]} points
 * @param {boolean} closed
 */
export function smoothPath(points, closed) {
  const n = points.length;
  const p = (/** @type {number} */ i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${at(points[0])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    d += `C${at([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${at([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${at(c)}`;
  }
  return closed ? `${d}Z` : d;
}

/**
 * Point on the arch at a distance from the midline, with the direction towards the back
 * of the mouth and the direction out towards the cheek. Works on the viewer's right side.
 * @param {"upper" | "lower"} arch
 * @param {number} distance
 */
function archPoint(arch, distance) {
  const { a, b } = ARCHES[arch];
  let t = 0;
  let travelled = 0;
  const step = 0.002;
  while (travelled < distance) {
    travelled += Math.hypot(a * Math.cos(t), b * Math.sin(t)) * step;
    t += step;
  }
  const length = Math.hypot(a * Math.cos(t), b * Math.sin(t));
  /** @type {Point} */
  const back = [(a * Math.cos(t)) / length, (b * Math.sin(t)) / length];
  return { x: a * Math.sin(t), y: b - b * Math.cos(t), back, out: /** @type {Point} */ ([back[1], -back[0]]) };
}

/**
 * Converts millimetres on the viewer's right half into chart units.
 * @param {"upper" | "lower"} arch
 * @param {"left" | "right"} side
 * @param {number} x
 * @param {number} y
 * @returns {Point}
 */
function toChart(arch, side, x, y) {
  const direction = arch === "upper" ? 1 : -1;
  return [CENTRE_X + (side === "left" ? x : -x) * SCALE, ARCHES[arch].front + direction * y * SCALE];
}

/** Every tooth, ready to draw. */
export const CHART_TEETH = TEETH.map((tooth) => {
  const sizes = SIZES[tooth.arch];
  const [width, depth] = sizes[tooth.position - 1];
  const before = sizes.slice(0, tooth.position - 1).reduce((sum, [w]) => sum + w + GAP, GAP / 2);
  const centre = archPoint(tooth.arch, before + width / 2);
  const shape = SHAPES[tooth.arch][tooth.position - 1];
  /** Tooth frame to chart. `grow` adds a margin in millimetres. */
  const place = (/** @type {number} */ x, /** @type {number} */ y, grow = 0) => {
    const along = x * (width / 2 + grow);
    const across = y * (depth / 2 + grow);
    return toChart(
      tooth.arch,
      tooth.side,
      centre.x + along * centre.back[0] + across * centre.out[0],
      centre.y + along * centre.back[1] + across * centre.out[1]
    );
  };
  const label = place(0, 1, 5);
  const middle = place(0, 0);
  return {
    ...tooth,
    outline: smoothPath(shape.outline.map(([x, y]) => place(x, y)), true),
    collar: smoothPath(shape.outline.map(([x, y]) => place(x, y, 1.05)), true),
    grooves: shape.grooves.map((line) => smoothPath(line.map(([x, y]) => place(x, y)), false)),
    cusps: shape.cusps.map(([x, y, r]) => {
      const [cx, cy] = place(x, y);
      return { cx: round(cx), cy: round(cy), r: round((r * Math.min(width, depth) * SCALE) / 2) };
    }),
    cx: round(middle[0]),
    cy: round(middle[1]),
    labelX: round(label[0]),
    labelY: round(label[1]),
  };
});

/**
 * A line running parallel to the arch, `offset` millimetres towards the cheek.
 * @param {"upper" | "lower"} arch
 * @param {number} offset
 * @param {number} [extra] How far past the last tooth to continue, in millimetres.
 * @returns {Point[]}
 */
function parallel(arch, offset, extra = 1) {
  const total = SIZES[arch].reduce((sum, [w]) => sum + w + GAP, GAP / 2) + extra;
  const steps = 12;
  /** @type {Point[]} */
  const half = Array.from({ length: steps + 1 }, (_, i) => {
    const p = archPoint(arch, (total * i) / steps);
    return [p.x + p.out[0] * offset, p.y + p.out[1] * offset];
  });
  return [
    ...half.slice(1).reverse().map(([x, y]) => toChart(arch, "right", x, y)),
    ...half.map(([x, y]) => toChart(arch, "left", x, y)),
  ];
}

const VIEW_MARGIN = 12;

/** Soft tissue behind the teeth, and the part of the chart to show for each arch. */
export const CHART_ARCHES = /** @type {const} */ (["upper", "lower"]).map((arch) => {
  const ends = parallel(arch, 0, 0.5);
  const [, backY] = ends[0];
  const front = ARCHES[arch].front;
  const top = arch === "upper" ? 0 : backY - 7 * SCALE - VIEW_MARGIN;
  const bottom = arch === "upper" ? backY + 7 * SCALE + VIEW_MARGIN : CHART.height;
  return {
    arch,
    /** Centre line of the gum ridge; drawn as a wide rounded stroke. */
    ridge: smoothPath(ends, false),
    /** Palate or floor of the mouth. */
    inner: smoothPath(parallel(arch, -4, 0), true),
    frontY: front,
    backY: round(backY),
    viewBox: `0 ${round(top)} ${CHART.width} ${round(bottom - top)}`,
  };
});
export const RIDGE_WIDTH = 13.4 * SCALE;
