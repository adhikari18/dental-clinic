#!/usr/bin/env node
/**
 * Creates the printable aftercare cards.
 *
 *   npm run aftercare-cards                 # cards for every published guide
 *   npm run aftercare-cards -- --preview    # samples of every guide, marked "do not print"
 *
 * Files go to print/aftercare-cards/ (not committed). `npm run build:azure` also puts them
 * next to the CMS, at /admin/aftercare-cards/.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { cardPage, createQr, indexPage, SHEETS, sheetPage } from "./cards.mjs";
import { loadCards } from "./rules.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const LOGO_TYPES = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp" };

/** The logo as a data URL, so each page prints on its own. */
function readLogo(root, logo) {
  if (!logo) return "";
  const images = join(root, "templates/editorial/public/images");
  const file = normalize(join(root, "templates/editorial/public", logo));
  const type = LOGO_TYPES[extname(file).toLowerCase()];
  if (!file.startsWith(images + sep) || !type) throw new Error(`The card logo (${logo}) must be a PNG, JPG, SVG or WebP image in /images.`);
  return `data:${type};base64,${readFileSync(file).toString("base64")}`;
}

/** Writes the cards to `out`, replacing what was there. Returns what was and wasn't created. */
export async function generateCards({ out, preview = false, root = ROOT, now = new Date() }) {
  const { clinic, problems, guides } = loadCards(root, now);
  const logo = readLogo(root, clinic.logo);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  for (const guide of guides) {
    if (!preview && (problems.length || guide.problems.length)) continue;
    const { svg, png } = await createQr(guide.url);
    const dir = join(out, guide.slug);
    mkdirSync(dir);
    const input = { clinic, guide, svg, logo, sample: preview };
    const files = [
      { name: preview ? "sample-card.html" : "card.html", label: "Single card", data: cardPage(input) },
      ...Object.keys(SHEETS).map((s) => ({ name: `${preview ? "sample-" : ""}sheet-${s}.html`, label: `10 cards, ${SHEETS[s].label}`, data: sheetPage(input, s) })),
      // Codes on their own can't be marked as samples, so previews leave them out.
      ...(preview
        ? []
        : [
            { name: `${guide.slug}-qr.svg`, label: "QR code, SVG", data: svg, download: true },
            { name: `${guide.slug}-qr.png`, label: "QR code, PNG", data: png, download: true },
          ]),
    ];
    for (const f of files) writeFileSync(join(dir, f.name), f.data);
    guide.files = files.map(({ name, label, download }) => ({ href: `${guide.slug}/${name}`, label, download }));
  }
  writeFileSync(join(out, "index.html"), indexPage({ clinic, problems, guides, preview }));
  return { problems, guides };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const unknown = process.argv.slice(2).filter((a) => a !== "--preview");
  if (unknown.length) {
    console.error(`Unknown option ${unknown.join(" ")}. Use --preview for samples.`);
    process.exit(1);
  }
  const preview = process.argv.includes("--preview");
  const out = join(ROOT, "print/aftercare-cards");
  const { problems, guides } = await generateCards({ out, preview });
  const made = guides.filter((g) => g.files);
  if (problems.length) console.log(`${preview ? "Real cards can't be printed yet" : "No cards created"}:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  for (const g of guides) {
    console.log(`\n${g.treatment}: ${g.files ? (preview ? "sample created" : "created") : "not created"}\n  ${g.url}`);
    if (g.problems.length) console.log(g.problems.map((p) => `  - ${p}`).join("\n"));
  }
  console.log(`\nOpen ${join(out, "index.html")}`);
  if (!preview && !made.length) process.exitCode = 1;
}
