import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { MAX_TREATMENTS, parseSelection, rowDiffers, selectionQuery } from "../templates/editorial/src/lib/patient-tools/comparison.mjs";
import { nextStep, relevantAnswers, visibleSteps } from "../templates/editorial/src/lib/patient-tools/navigator.mjs";
import { isPrivatePath } from "../templates/editorial/src/lib/patient-tools/privacy.mjs";
import { PROCEDURES, sceneProblem } from "../templates/editorial/src/lib/patient-tools/procedures.mjs";
import { addDays, guideIsOver, localDate, recoveryDay, stageDays, stageIndexForDay, stageProblem } from "../templates/editorial/src/lib/patient-tools/recovery.mjs";
import { draftsVisible, isRealDate, isVisible, reviewProblems } from "../templates/editorial/src/lib/patient-tools/review.mjs";
import { neighbour, TEETH, toothByNumber } from "../templates/editorial/src/lib/patient-tools/teeth.mjs";
import { CHART_TEETH } from "../templates/editorial/src/lib/patient-tools/toothGeometry.mjs";
import { SHARED_PATHS, TEMPLATES } from "./templates.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const content = join(root, "clinics/demo/patient-tools");
const readJson = (file) => JSON.parse(readFileSync(join(content, file), "utf8"));
const readFolder = (folder) => readdirSync(join(content, folder)).map((f) => ({ slug: f.replace(".json", ""), ...readJson(`${folder}/${f}`) }));
const approved = { status: "published", reviewerName: "Dr. Test Reviewer", lastReviewed: "2026-01-15", openItems: [] };
const now = new Date("2026-02-01T12:00:00Z");

/* Review states */

test("only published content is visible in production", () => {
  for (const env of [{}, { NODE_ENV: "production" }, { NODE_ENV: "production", PATIENT_TOOLS_PREVIEW: "false" }]) assert.equal(draftsVisible(env), false);
  assert.equal(draftsVisible({ NODE_ENV: "development" }), true);
  assert.equal(draftsVisible({ NODE_ENV: "production", PATIENT_TOOLS_PREVIEW: "true" }), true);
  assert.deepEqual(["draft", "reviewed", "published"].map((status) => isVisible({ status, openItems: [] }, false)), [false, false, true]);
});

test("content can't be reviewed or published without a named dentist, a real date and closed items", () => {
  assert.deepEqual(reviewProblems(approved, now), []);
  assert.deepEqual(reviewProblems({ status: "draft", openItems: ["x"] }, now), []);
  for (const change of [{ reviewerName: "[Dentist name]" }, { lastReviewed: "2026-02-30" }, { lastReviewed: "2026-03-01" }, { openItems: ["Confirm this"] }]) {
    for (const status of ["reviewed", "published"]) assert.equal(reviewProblems({ ...approved, ...change, status }, now).length, 1, JSON.stringify(change));
  }
});

test("a reviewer name and date are optional", () => {
  assert.deepEqual(reviewProblems({ status: "published", reviewerName: "", lastReviewed: "", openItems: [] }, now), []);
});

test("content that isn't a draft in the repository meets the publishing rules", () => {
  const all = ["concerns", "treatments", "comparisons", "aftercare"].flatMap(readFolder);
  for (const file of ["urgent-guidance", "navigator-questions", "tooth-explorer"]) all.push({ slug: file, ...readJson(`${file}.json`) });
  for (const item of all) assert.deepEqual(reviewProblems(item.review), [], item.slug);
});

/* Recovery dates */

test("recovery days count across months, years, leap days and clock changes", () => {
  for (const [procedure, today, day] of [
    ["2026-03-10", "2026-03-10", 0],
    ["2026-01-31", "2026-02-01", 1],
    ["2026-12-30", "2027-01-02", 3],
    ["2028-02-28", "2028-03-01", 2],
    ["2027-02-28", "2027-03-01", 1],
    ["2026-03-07", "2026-03-09", 2], // US clocks go forward on March 8
    ["2026-10-31", "2026-11-02", 2], // US clocks go back on November 1
    ["2026-01-01", "2026-12-31", 364],
  ]) {
    assert.equal(recoveryDay(procedure, today), day, `${procedure} to ${today}`);
    assert.equal(addDays(procedure, day), today);
  }
});

test("future, missing and impossible procedure dates have no recovery day", () => {
  for (const date of ["2026-03-11", "", "2026-02-30", "yesterday"]) assert.equal(recoveryDay(date, "2026-03-10"), null, date);
  assert.equal(isRealDate("2026-13-01"), false);
});

test("today is the date where the patient is, right up to midnight", () => {
  assert.equal(localDate(new Date(2026, 11, 31, 23, 59)), "2026-12-31");
  assert.equal(localDate(new Date(2027, 0, 1, 0, 0)), "2027-01-01");
});

test("each guide has its own timeline without gaps, and every day finds its stage", () => {
  const guides = readFolder("aftercare");
  assert.equal(new Set(guides.map((g) => JSON.stringify(g.stages.map((s) => [s.startDay, s.endDay])))).size, guides.length);
  for (const g of guides) {
    const stages = g.stages.map((s) => ({ startDay: s.startDay, endDay: s.endDay ?? null }));
    assert.equal(stageProblem(stages), null, g.slug);
    for (let day = 0; day < 400; day++) {
      const s = stages[stageIndexForDay(stages, day)];
      assert.ok(day >= s.startDay && (guideIsOver(stages, day) || s.endDay === null || day <= s.endDay), `${g.slug} day ${day}`);
    }
  }
});

test("stage mistakes are reported", () => {
  assert.match(stageProblem([]), /at least one/);
  assert.match(stageProblem([{ startDay: 1, endDay: 2 }]), /start on day 0/);
  assert.match(stageProblem([{ startDay: 0, endDay: 1 }, { startDay: 3, endDay: 4 }]), /start on day 2/);
  assert.match(stageProblem([{ startDay: 0, endDay: null }, { startDay: 1, endDay: 2 }]), /last day/);
  assert.deepEqual([stageDays({ startDay: 0, endDay: 0 }), stageDays({ startDay: 4, endDay: 7 }), stageDays({ startDay: 8, endDay: null })], ["Day 0", "Days 4–7", "Day 8 onward"]);
  assert.equal(guideIsOver([{ startDay: 0, endDay: 7 }], 7), false);
  assert.equal(guideIsOver([{ startDay: 0, endDay: 7 }], 8), true);
  assert.equal(guideIsOver([{ startDay: 0, endDay: null }], 900), false);
});

/* Dental Concern Navigator */

test("every route through every concern ends, and every question can be reached and skipped", () => {
  const questions = new Map(readJson("navigator-questions.json").questions.map((q) => [q.id, q]));
  for (const concern of readFolder("concerns")) {
    const reached = new Set();
    const optionsSeen = new Set();
    const seen = new Set();
    // Only the options that conditions look at can change the route, so the others stand in for each other.
    const walk = (answers, from) => {
      const id = nextStep(concern.steps, answers, from);
      const key = JSON.stringify([from, answers]);
      if (seen.has(key)) return;
      seen.add(key);
      if (id === null) {
        assert.deepEqual(relevantAnswers(concern.steps, answers), answers);
        return;
      }
      reached.add(id);
      const matters = new Set(concern.steps.filter((s) => s.showWhen?.question === id).flatMap((s) => s.showWhen.anyOf));
      const options = questions.get(id).options.map((o) => o.id);
      options.forEach((o) => optionsSeen.add(`${id}:${o}`));
      const other = options.find((o) => !matters.has(o));
      for (const choice of [[], ...[...matters].map((o) => [o]), ...(other ? [[other]] : [])]) walk({ ...answers, [id]: choice }, id);
    };
    walk({}, null);
    assert.deepEqual([...reached].sort(), concern.steps.map((s) => s.question).sort(), concern.slug);
  }
});

test("changing an earlier answer drops the answers that depended on it", () => {
  const steps = [{ question: "a" }, { question: "b", showWhen: { question: "a", anyOf: ["yes"] } }, { question: "c", showWhen: { question: "b", anyOf: ["x"] } }, { question: "d" }];
  assert.deepEqual(visibleSteps(steps, { a: ["yes"], b: ["x"] }).map((s) => s.question), ["a", "b", "c", "d"]);
  assert.deepEqual(relevantAnswers(steps, { a: ["no"], b: ["x"], c: ["y"], d: ["z"] }), { a: ["no"], d: ["z"] });
  assert.equal(nextStep(steps, { a: [] }, "a"), "d");
});

/* Interactive Tooth Explorer */

test("the 32 teeth follow the Universal Numbering System, from the patient's side", () => {
  assert.deepEqual(TEETH.map((t) => t.number), Array.from({ length: 32 }, (_, i) => i + 1));
  assert.equal(new Set(TEETH.map((t) => t.name)).size, 32);
  for (const [number, name] of [
    [1, "Upper right third molar (wisdom tooth)"],
    [3, "Upper right first molar"],
    [6, "Upper right canine"],
    [8, "Upper right central incisor"],
    [9, "Upper left central incisor"],
    [14, "Upper left first molar"],
    [16, "Upper left third molar (wisdom tooth)"],
    [17, "Lower left third molar (wisdom tooth)"],
    [19, "Lower left first molar"],
    [22, "Lower left canine"],
    [24, "Lower left central incisor"],
    [25, "Lower right central incisor"],
    [30, "Lower right first molar"],
    [32, "Lower right third molar (wisdom tooth)"],
  ]) assert.equal(toothByNumber(number).name, name);
});

test("the chart draws the patient's right on the left, with the upper teeth on top", () => {
  assert.equal(CHART_TEETH.length, 32);
  const middle = (CHART_TEETH[7].cx + CHART_TEETH[8].cx) / 2;
  const lowestUpper = Math.max(...CHART_TEETH.slice(0, 16).map((t) => t.cy));
  CHART_TEETH.forEach((drawn, i) => {
    const tooth = TEETH[i];
    assert.equal(drawn.cx < middle, tooth.side === "right", tooth.name);
    if (tooth.arch === "lower") assert.ok(drawn.cy > lowestUpper, tooth.name);
  });
});

test("arrow keys reach every tooth", () => {
  const reached = new Set([1]);
  for (const n of reached) for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]) reached.add(neighbour(n, key));
  assert.equal(reached.size, 32);
  assert.deepEqual([neighbour(8, "ArrowRight"), neighbour(25, "ArrowRight"), neighbour(3, "ArrowDown"), neighbour(30, "ArrowUp"), neighbour(1, "ArrowLeft")], [9, 24, 30, 3, 1]);
});

/* Treatment comparison */

test("comparison links restore two or three known treatments and ignore the rest", () => {
  const known = ["a", "b", "c", "d"];
  for (const list of [["a", "b"], ["c", "a", "b"]]) assert.deepEqual(parseSelection(new URLSearchParams(selectionQuery(list)).get("treatments"), known), list);
  assert.deepEqual(parseSelection("a,a,<script>,b,c,d", known), ["a", "b", "c"]);
  assert.equal(MAX_TREATMENTS, 3);
  assert.deepEqual([parseSelection(null, known), selectionQuery([])], [[], ""]);
});

test("rows differ when any treatment says something else", () => {
  const cell = (headline, points = []) => ({ headline, points });
  assert.equal(rowDiffers([cell("Two visits"), cell("two visits")]), false);
  assert.equal(rowDiffers([cell("Two visits"), cell("Two visits"), cell("One visit")]), true);
  assert.equal(rowDiffers([cell("Two visits"), undefined]), true);
});

/* Privacy */

/* Treatment drawings */

test("drawing steps are known, from one treatment and in order", () => {
  assert.equal(sceneProblem([]), undefined);
  assert.equal(sceneProblem(["implant-plan", "implant-crown"]), undefined);
  assert.match(sceneProblem(["implant-plan", "nonsense"]), /that exist/);
  assert.match(sceneProblem(["implant-plan", "bridge-final"]), /same treatment/);
  assert.match(sceneProblem(["implant-post", "implant-plan"]), /in this order/);
  assert.match(sceneProblem(["implant-post", "implant-post"]), /once/);
});

test("every drawing is used, offered in the CMS and captioned without promises", () => {
  const treatments = readFolder("treatments");
  const scenes = Object.values(PROCEDURES).flatMap((p) => p.scenes);
  for (const t of treatments) assert.equal(sceneProblem((t.steps ?? []).map((s) => s.scene)), undefined, t.slug);
  assert.deepEqual(treatments.flatMap((t) => (t.steps ?? []).map((s) => s.scene)).sort(), [...scenes].sort());
  const config = readFileSync(join(root, "showcase/admin/config.yml"), "utf8");
  const offered = config.slice(config.indexOf("name: scene\n"), config.indexOf("label: Comparison rows"));
  assert.deepEqual([...offered.matchAll(/value: ([\w-]+)/g)].map((m) => m[1]).sort(), [...scenes].sort());
  for (const { caption } of treatments.flatMap((t) => t.steps ?? [])) {
    assert.doesNotMatch(caption, /perfect|painless|guarantee|permanent|forever|beautiful|like new|\d+ ?%|blood|needle|drill|\bcut\b/i, caption);
  }
});

test("analytics is kept off the patient tools and aftercare guides", () => {
  for (const path of ["/patient-tools", "/patient-tools/", "/patient-tools/dental-concerns/", "/aftercare", "/aftercare/tooth-extraction"]) assert.equal(isPrivatePath(path), true, path);
  for (const path of ["/", "/services/dental-implants", "/aftercare-info", "/blog/patient-tools"]) assert.equal(isPrivatePath(path), false, path);
});

/* Five templates, one copy of the logic */

test("shared files are the same in every template", () => {
  const files = (path) => (statSync(path).isDirectory() ? readdirSync(path, { recursive: true }).map((f) => join(path, f)).filter((f) => statSync(f).isFile() && !f.endsWith(".DS_Store")) : [path]);
  const [source, ...others] = TEMPLATES.map((t) => join(root, "templates", t.name));
  for (const shared of SHARED_PATHS) {
    if (!existsSync(join(source, shared))) continue;
    const expected = files(join(source, shared)).map((f) => relative(source, f)).sort();
    for (const template of others) {
      assert.deepEqual(files(join(template, shared)).map((f) => relative(template, f)).sort(), expected, `${relative(root, template)}/${shared}`);
      for (const file of expected) assert.ok(readFileSync(join(source, file)).equals(readFileSync(join(template, file))), `${relative(root, join(template, file))} differs. Run \`npm run sync-content\`.`);
    }
  }
});

test("each template's look covers everything the shared tools use", () => {
  const keys = (template) => [...readFileSync(join(root, "templates", template, "src/components/patientToolsTheme.ts"), "utf8").matchAll(/^ {2}(\w+):/gm)].map((m) => m[1]).sort();
  const expected = keys("editorial");
  for (const { name } of TEMPLATES) {
    assert.deepEqual(keys(name), expected, name);
    assert.match(readFileSync(join(root, "templates", name, "src/app/globals.css"), "utf8"), /--pt-ink:[\s\S]*--pt-sticky-top:/, name);
  }
});
