/** Draws the QR codes and the pages to print. */
import QRCode from "qrcode";
import { PNG } from "pngjs";
import decodeQR from "qr/decode.js";

/** Blank modules around the code. Scanners need four. */
export const QUIET_ZONE = 4;
/** Printed size in millimeters, quiet zone included. */
export const QR_SIZE_MM = 31;
/** Smaller squares are hard for older phones and office printers. */
export const MIN_MODULE_MM = 0.5;
export const CARD_MM = { width: 88.9, height: 50.8 };
export const SHEETS = {
  a4: { label: "A4", css: "A4", width: 210, height: 297 },
  letter: { label: "US Letter", css: "letter", width: 215.9, height: 279.4 },
};
const COLUMNS = 2;
const ROWS = 5;

const OPTIONS = { errorCorrectionLevel: "M", margin: QUIET_ZONE, color: { dark: "#000000", light: "#ffffff" } };

/** Reads a PNG the way a phone would, with a different library than the one that drew it. */
export function readQr(png) {
  const { width, height, data } = PNG.sync.read(png);
  return decodeQR({ width, height, data });
}

/** Creates the code as SVG and PNG, and checks that the picture leads to the right address. */
export async function createQr(url) {
  const modules = QRCode.create(url, OPTIONS).modules.size + QUIET_ZONE * 2;
  const moduleMm = QR_SIZE_MM / modules;
  if (moduleMm < MIN_MODULE_MM) throw new Error(`${url} is too long for a card: its squares would be ${moduleMm.toFixed(2)} mm wide.`);
  const svg = await QRCode.toString(url, { ...OPTIONS, type: "svg" });
  // At least 1200 pixels, and a whole number per square so edges stay sharp.
  const png = await QRCode.toBuffer(url, { ...OPTIONS, type: "png", scale: Math.ceil(1200 / modules) });
  const read = readQr(png);
  if (read !== url) throw new Error(`The QR code for ${url} reads as ${read}.`);
  return { svg, png, moduleMm };
}

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** The address as people would type it. */
const shortUrl = (url) => url.replace(/^https:\/\/(www\.)?/, "");

const STYLE = `
  * { box-sizing: border-box; margin: 0; }
  body { font-family: system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif; color: #111; background: #fff; }
  .card { position: relative; width: ${CARD_MM.width}mm; height: ${CARD_MM.height}mm; overflow: hidden; background: #fff; display: grid; grid-template-columns: 1fr ${QR_SIZE_MM}mm; column-gap: 2mm; padding: 4.5mm 3.5mm 4mm 5mm; break-inside: avoid; }
  .text { display: flex; flex-direction: column; min-width: 0; }
  .logo { max-width: 40mm; max-height: 9mm; align-self: flex-start; object-fit: contain; }
  .clinic { font-size: 8.5pt; font-weight: 600; line-height: 1.2; }
  .treatment { font-size: 14pt; font-weight: 700; line-height: 1.1; margin-top: 3mm; }
  .cta { font-size: 8.5pt; line-height: 1.3; margin-top: 1.5mm; }
  .phones { margin-top: auto; font-size: 8pt; line-height: 1.4; }
  .phones strong { font-weight: 700; }
  .qr { width: ${QR_SIZE_MM}mm; height: ${QR_SIZE_MM}mm; align-self: start; }
  .qr svg { display: block; width: 100%; height: 100%; }
  .url { position: absolute; right: 3.5mm; bottom: 4mm; width: ${QR_SIZE_MM + 6}mm; text-align: right; font-size: 6.5pt; line-height: 1.25; overflow-wrap: anywhere; }
  .sample { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 25pt; font-weight: 800; letter-spacing: 1mm; color: #b00020; opacity: .8; transform: rotate(-14deg); text-align: center; line-height: 1; }
`;

function card({ clinic, guide, svg, logo, sample }) {
  return `<div class="card">
  <div class="text">
    ${logo ? `<img class="logo" src="${logo}" alt="${escape(clinic.name)}">` : `<p class="clinic">${escape(clinic.name)}</p>`}
    <p class="treatment">${escape(guide.treatment)}</p>
    <p class="cta">${escape(clinic.callToAction)}</p>
    <div class="phones">
      <p>Questions? <strong>${escape(clinic.phone)}</strong></p>
      ${clinic.afterHours ? `<p>After hours: <strong>${escape(clinic.afterHours)}</strong></p>` : ""}
    </div>
  </div>
  <div class="qr">${svg}</div>
  <p class="url">${escape(shortUrl(guide.url)).replaceAll("/", "<wbr>/")}</p>
  ${sample ? `<div class="sample">SAMPLE<br>DO NOT PRINT</div>` : ""}
</div>`;
}

const page = (title, style, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${escape(title)}</title>
<style>${STYLE}${style}</style>
</head>
<body>
${body}
</body>
</html>
`;

/** One card on a page of its own size, for a print shop or card printer. */
export const cardPage = (input) => page(`${input.guide.treatment} card`, `@page { size: ${CARD_MM.width}mm ${CARD_MM.height}mm; margin: 0; }`, card(input));

/** Ten cards on a sheet, with marks to cut along. */
export function sheetPage(input, sheet) {
  const { label, css, width, height } = SHEETS[sheet];
  const left = (width - CARD_MM.width * COLUMNS) / 2;
  const top = (height - CARD_MM.height * ROWS) / 2;
  const marks = [];
  const mark = (x, y, w, h) => marks.push(`<i style="left:${x.toFixed(2)}mm;top:${y.toFixed(2)}mm;width:${w}mm;height:${h}mm"></i>`);
  for (let c = 0; c <= COLUMNS; c++) for (const y of [top - 6, top + CARD_MM.height * ROWS + 1]) mark(left + c * CARD_MM.width, y, 0.2, 5);
  for (let r = 0; r <= ROWS; r++) for (const x of [left - 6, left + CARD_MM.width * COLUMNS + 1]) mark(x, top + r * CARD_MM.height, 5, 0.2);
  return page(
    `${input.guide.treatment} cards, ${label}`,
    `@page { size: ${css} portrait; margin: 0; }
  .sheet { position: relative; width: ${width}mm; height: ${height - 0.5}mm; overflow: hidden; }
  .cards { position: absolute; left: ${left}mm; top: ${top}mm; display: grid; grid-template-columns: repeat(${COLUMNS}, ${CARD_MM.width}mm); }
  .sheet i { position: absolute; background: #999; print-color-adjust: exact; -webkit-print-color-adjust: exact; }`,
    `<div class="sheet">${marks.join("")}<div class="cards">${card(input).repeat(COLUMNS * ROWS)}</div></div>`
  );
}

/** The page staff open to find the files. */
export function indexPage({ clinic, problems, guides, preview }) {
  const list = (items) => `<ul>${items.map((i) => `<li>${escape(i)}</li>`).join("")}</ul>`;
  const body = guides
    .map((g) => {
      const files = g.files ?? [];
      return `<section><h2>${escape(g.treatment)}</h2><p><code>${escape(g.url)}</code></p>${
        files.length ? `<p class="files">${files.map((f) => `<a href="${escape(f.href)}"${f.download ? " download" : ""}>${escape(f.label)}</a>`).join("")}</p>` : ""
      }${g.problems.length ? `<h3>Before this can be printed</h3>${list(g.problems)}` : ""}</section>`;
    })
    .join("\n");
  return page(
    "Aftercare cards",
    `body { max-width: 46rem; margin: 0 auto; padding: 3rem 1.25rem; font-size: 1.05rem; line-height: 1.6; }
  h1 { font-size: 2rem; line-height: 1.2; } h2 { font-size: 1.35rem; } h3 { font-size: 1rem; margin-top: 1rem; }
  section, .note { border: 1px solid #c9ced6; border-radius: 10px; padding: 1.25rem 1.5rem; margin-top: 1.25rem; }
  .note { border: 2px solid #b45309; background: #fffbeb; } ul { padding-left: 1.25rem; } code { overflow-wrap: anywhere; }
  .files { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .75rem; } .files a { border: 1px solid #1f4e79; border-radius: 8px; padding: .55rem .9rem; color: #1f4e79; font-weight: 600; text-decoration: none; }
  .files a:hover { background: #eef4fa; }`,
    `<h1>Aftercare cards</h1>
<p>For staff at ${escape(clinic.name)}. Print at 100% size ("Actual size", not "Fit to page"). Scan one card with a phone before you print the rest.</p>
${preview ? `<div class="note"><strong>These are samples.</strong> They're marked "do not print" because they were made for a preview.</div>` : ""}
${problems.length ? `<div class="note"><strong>No cards can be printed yet.</strong>${list(problems)}</div>` : ""}
${body || "<p>There are no aftercare guides yet.</p>"}`
  );
}
