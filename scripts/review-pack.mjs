/**
 * Writes every clinical text and drawing in the patient tools into one printable document,
 * for a dentist who reviews on paper. Run `npm run review-pack`, open the file and print it
 * or save it as a PDF. It only reads the content: approvals are still entered in the CMS.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as procedures from "../templates/editorial/src/lib/patient-tools/procedures.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const app = join(root, "templates/editorial");
const content = join(root, "clinics/demo/patient-tools");
const require = createRequire(join(app, "package.json"));
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

/** Loads one of the site's TypeScript files, so the drawings and row names match the site. */
function load(file) {
  const source = readFileSync(join(app, "src", file), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } });
  const module = { exports: {} };
  const need = (name) => (name === "@/lib/patient-tools/procedures.mjs" ? procedures : require(name));
  new Function("require", "module", "exports", outputText)(need, module, module.exports);
  return module.exports;
}
const { ProcedureDrawing } = load("components/patient-tools/ProcedureDrawing.tsx");
const { COMPARISON_ROWS } = load("content/patientTools/types.ts");

const read = (file) => JSON.parse(readFileSync(join(content, file), "utf8"));
const folder = (name) =>
  readdirSync(join(content, name))
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ slug: f.slice(0, -5), ...read(`${name}/${f}`) }))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const MISSING = '<p class="missing">Nothing written yet. Write it here if it should be included:</p><div class="lines"></div>';
const p = (text) => (text ? `<p>${esc(text)}</p>` : MISSING);
const ul = (items) => (items?.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : MISSING);
const block = (title, body) => `<h4>${esc(title)}</h4>${body}`;
const faqs = (list) => (list?.length ? block("Common questions", list.map((f) => `<p><b>${esc(f.question)}</b><br>${esc(f.answer)}</p>`).join("")) : "");

const entries = [];
/** Where an item shows, for whoever makes the changes afterwards. */
function location(pages, file) {
  return `<div class="where"><p><b>On the website:</b> ${pages.map(([path, note]) => `${esc(path)}${note ? ` (${esc(note)})` : ""}`).join("; ") || "no page yet"}</p><p><b>To change it:</b> clinics/demo/patient-tools/${esc(file)}</p></div>`;
}

function entry(title, review, where, body) {
  const number = entries.length + 1;
  entries.push({ number, title });
  const open = review.openItems ?? [];
  return `<article>
<h3><span class="num">${number}</span> ${esc(title)}</h3>
${location(...where)}
${review.status === "published" ? `<p class="meta">Already published, reviewed by ${esc(review.reviewerName)} on ${esc(review.lastReviewed)}.</p>` : ""}
${review.sourceNotes ? `<p class="meta">Drafted from: ${esc(review.sourceNotes.replace(/^Drafted from /i, ""))}</p>` : ""}
${body}
${open.length ? `<div class="open"><h4>Questions for you</h4>${open.map((q) => `<p>${esc(q)}</p><div class="lines"></div>`).join("")}</div>` : ""}
<div class="decide">☐ Approve as written &nbsp;&nbsp; ☐ Approve with my changes &nbsp;&nbsp; ☐ Do not publish<span>Initials: ______</span></div>
</article>`;
}

const urgent = read("urgent-guidance.json");
const navigator = read("navigator-questions.json");
const explorer = read("tooth-explorer.json");
const concerns = folder("concerns");
const treatments = folder("treatments");
const comparisons = folder("comparisons");
const guides = folder("aftercare");

const questionNumber = new Map(navigator.questions.map((q, i) => [q.id, `Q${i + 1}`]));
const question = new Map(navigator.questions.map((q) => [q.id, q]));
const treatmentName = new Map(treatments.map((t) => [t.slug, t.name]));
const URGENT = { emergency: "shows EMERGENCY ROOM advice", call: "shows CALL THE CLINIC NOW advice" };

const TOOLS = "/patient-tools";
const NAVIGATOR = `${TOOLS}/dental-concerns`;
const COMPARE = `${TOOLS}/compare-treatments`;
const aftercarePages = guides.map((g) => [`/aftercare/${g.slug}`]);
/** A treatment shows in the comparison tool, next to at least one other. */
function treatmentPages(t) {
  const other = t.compareWith?.[0] ?? treatments.find((x) => x.slug !== t.slug).slug;
  return [
    [`${COMPARE}?treatments=${t.slug},${other}`],
    ...comparisons.filter((c) => c.treatments.includes(t.slug)).map((c) => [`${COMPARE}/${c.slug}`]),
  ];
}

const sections = [
  [
    "Urgent help",
    entry("Emergency and urgent advice", urgent.review, [[[NAVIGATOR], ...aftercarePages], "urgent-guidance.json"], [
      block("Short warning on the printed concern summary", p(urgent.banner)),
      block(urgent.emergency.heading, ul(urgent.emergency.signs)),
      block(urgent.callNow.heading, ul(urgent.callNow.signs)),
      ...urgent.firstAid.map((f) => block(`First aid: ${f.title}`, ul(f.steps))),
    ].join("")),
  ],
  [
    "Questions the site asks",
    entry(
      "Questions and answers, including which answers trigger urgent advice",
      navigator.review,
      [[[NAVIGATOR, "after choosing a concern"]], "navigator-questions.json"],
      navigator.questions
        .map((q) => `<h4>${questionNumber.get(q.id)}. ${esc(q.prompt)}</h4>${q.help ? p(q.help) : ""}<ul>${q.options.map((o) => `<li>${esc(o.label)}${o.urgent ? ` <b class="flag">→ ${URGENT[o.urgent]}</b>` : ""}</li>`).join("")}</ul>`)
        .join("")
    ),
  ],
  [
    "Concerns patients can choose",
    concerns
      .map((c) =>
        entry(c.title, c.review, [[[NAVIGATOR, `choose “${c.title}”`]], `concerns/${c.slug}.json`], [
          block(
            "Questions asked (see the list above)",
            ul(c.steps.map((s) => {
              const when = s.showWhen?.question && question.get(s.showWhen.question);
              const answers = when && when.options.filter((o) => s.showWhen.anyOf.includes(o.id)).map((o) => o.label);
              return `${questionNumber.get(s.question)}. ${question.get(s.question).prompt}${answers ? ` (only if ${questionNumber.get(when.id)} is: ${answers.join(" / ")})` : ""}`;
            }))
          ),
          block("Summary", p(c.summary)),
          block("Possible explanations", c.explanations.length ? c.explanations.map((e) => `<p><b>${esc(e.title)}.</b> ${esc(e.text)}</p>`).join("") : MISSING),
          block("What the dentist may look at", ul(c.examine)),
          block("Next steps", ul(c.nextSteps)),
          block("Questions the patient could ask", ul(c.questionsToAsk)),
        ].join(""))
      )
      .join(""),
  ],
  [
    "Treatments in the comparison tool",
    treatments
      .map((t) =>
        entry(t.name, t.review, [treatmentPages(t), `treatments/${t.slug}.json`], [
          t.steps?.length
            ? `<h4>Drawings and captions</h4><div class="drawings">${t.steps
                .map((s, i) => `<figure>${renderToStaticMarkup(React.createElement(ProcedureDrawing, { scene: s.scene }))}<figcaption>${t.steps.length > 1 ? `${i + 1}. ` : ""}${esc(s.caption)}</figcaption></figure>`)
                .join("")}</div>`
            : "",
          `<table>${COMPARISON_ROWS.map(([key, label]) => {
            const cell = t.details[key];
            const filled = cell && (cell.headline || cell.points?.length);
            return `<tr><th>${esc(label)}${cell?.pending ? "<br><small>New: please check</small>" : ""}</th><td>${filled ? `${cell.headline ? `<b>${esc(cell.headline)}</b>` : ""}${cell.points?.length ? ul(cell.points) : ""}${cell.detail ? p(cell.detail) : ""}` : '<span class="missing">Nothing written yet</span>'}</td></tr>`;
          }).join("")}</table>`,
        ].join(""))
      )
      .join(""),
  ],
  [
    "Ready-made comparisons",
    comparisons
      .map((c) =>
        entry(c.title, c.review, [[[`${COMPARE}/${c.slug}`]], `comparisons/${c.slug}.json`], [
          block("Compares", ul(c.treatments.map((s) => treatmentName.get(s) ?? s))),
          block("Introduction", c.intro.map(p).join("")),
          block("What it often depends on", p(c.whenItDepends)),
          faqs(c.faqs),
        ].join(""))
      )
      .join(""),
  ],
  [
    "Tooth explorer",
    entry("Text shown when a patient explores the mouth", explorer.review, [[[`${TOOLS}/tooth-explorer`]], "tooth-explorer.json"], [
      ...[...Object.values(explorer.toothTypes), ...Object.values(explorer.regions)].map((t) => `<h4>${esc(t.title)}</h4>${p(t.role)}${p(t.notice)}<p><i>Common concerns:</i> ${esc(t.commonConcerns.join(", "))}</p>`),
      block("Inside a tooth", explorer.layers.map((l) => `<p><b>${esc(l.title)}.</b> ${esc(l.text)}</p>`).join("")),
    ].join("")),
  ],
  [
    "Aftercare guides",
    guides
      .map((g) =>
        entry(g.title, g.review, [[[`/aftercare/${g.slug}`]], `aftercare/${g.slug}.json`], [
          p(g.intro),
          ...g.stages.map((s) =>
            `<div class="stage"><h4 class="stage-title">${esc(s.label)} (day ${s.startDay}${s.endDay === s.startDay ? "" : s.endDay == null ? " onward" : ` to ${s.endDay}`}): ${esc(s.headline)}</h4>${[
              ["What to expect", s.expect],
              ["What may be normal", s.normal],
              ["How to care for the area", s.care],
              ["Eating and drinking", s.eat],
              ["Cleaning", s.hygiene],
              ["Avoid", s.avoid],
              ["Checklist", s.checklist],
            ].map(([title, items]) => block(title, ul(items))).join("")}${s.contact?.length ? block("Call the clinic if", ul(s.contact)) : ""}${faqs(s.faqs)}</div>`
          ),
          block("Call the clinic if (any stage)", ul(g.contactClinic)),
          g.emergencySigns?.length ? block("Extra emergency signs", ul(g.emergencySigns)) : "",
          faqs(g.faqs),
        ].join(""))
      )
      .join(""),
  ],
];

const colors = [...readFileSync(join(app, "src/app/globals.css"), "utf8").matchAll(/--pt-(?!sticky)[\w-]+:[^;]+;/g)].map((m) => m[0]).join("");
const openCount = [urgent, navigator, explorer, ...concerns, ...treatments, ...comparisons, ...guides].reduce((n, e) => n + (e.review.openItems?.length ?? 0), 0);
const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Patient content for dentist review</title><style>
:root{${colors}}
@page{size:letter;margin:16mm}
body{font:11pt/1.45 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#111;max-width:7.2in;margin:0 auto;padding:16px}
h1{font-size:20pt}h2{font-size:16pt;border-bottom:2px solid #111;break-before:page}h3{font-size:13.5pt;margin:0 0 4px}h4{font-size:11pt;margin:10px 0 2px;break-after:avoid}
p{margin:4px 0}ul{margin:2px 0;padding-left:18px}
article{border-top:1px solid #999;padding-top:12px;margin-top:22px}h3,h4,.meta{break-after:avoid}
.where{font-size:8.5pt;color:#555;border-left:3px solid #bbb;padding-left:8px;margin:4px 0 8px;overflow-wrap:anywhere;break-inside:avoid}.where p{margin:0}
.num{display:inline-block;min-width:1.8em;color:#555}.meta{color:#555;font-size:9.5pt}
.missing{color:#8a4b00;font-style:italic}.flag{color:#a11}
.lines{height:24px;border-bottom:1px solid #aaa;margin-bottom:28px}.lines::after{content:"";display:block;height:47px;border-bottom:1px solid #aaa}
.open{break-inside:avoid;border:1.5px solid #111;padding:4px 10px;margin-top:12px}
.decide{margin-top:14px;padding:8px 10px;background:#eee;break-inside:avoid;display:flex;gap:6px;flex-wrap:wrap;-webkit-print-color-adjust:exact;print-color-adjust:exact}.decide span{margin-left:auto}
table{border-collapse:collapse;width:100%;margin-top:8px}th,td{border:1px solid #bbb;text-align:left;vertical-align:top;padding:4px 7px}th{width:27%}tr{break-inside:avoid}
.drawings{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px}figure{margin:0;break-inside:avoid;font-size:9pt}figure svg{width:100%;background:var(--pt-wash);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.sign{margin-top:14px;line-height:2.6}
.index{columns:3;font-size:8.5pt;line-height:1.35}.index p{margin:0;break-inside:avoid}
</style></head><body>
<h1>Patient content for your review</h1>
<p>Prepared ${today}. ${entries.length} items, ${openCount} open questions.</p>
<p>This is the draft text and the drawings for new patient tools on the practice website. <b>None of it is visible to patients, and none of it will be until you approve it.</b></p>
<p><b>For each item:</b></p>
<ul>
<li>Correct anything on the page: cross out, rewrite or add.</li>
<li>Answer the questions for you. Where it says “Nothing written yet”, add the text or leave the item unpublished.</li>
<li>Tick one box and initial. You can review a few items at a time.</li>
</ul>
<p>The grey lines under each title show where the text appears on the website. They are for the web team.</p>
<p>Please check that nothing reads as a diagnosis or a promised result. Don't add medication doses or prices.</p>
<p>Items 1 and 2 matter most: the concern pages can't be published without them, and aftercare guides need item 1.</p>
<div class="sign">
<p>Dentist name: ______________________________ &nbsp; Credentials: ____________</p>
<p>Signature: _________________________________ &nbsp; Date: __________________</p>
<p>I have reviewed the items I initialed. My changes are marked on them.</p>
</div>
<h4>Contents</h4>
<div class="index">${entries.map((e) => `<p>${e.number}. ${esc(e.title)}</p>`).join("")}</div>
${sections.map(([title, body]) => `<h2>${esc(title)}</h2>${body}`).join("")}
</body></html>`;

const out = join(root, "print/dentist-review");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "review.html"), html);
console.log(`Wrote ${join(out, "review.html")}: ${entries.length} items, ${openCount} open questions.`);
