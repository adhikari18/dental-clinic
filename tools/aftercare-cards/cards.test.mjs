import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createQr, MIN_MODULE_MM, readQr } from "./cards.mjs";
import { generateCards } from "./generate.mjs";
import { guideUrl, siteUrlProblem } from "./rules.mjs";

const repo = join(dirname(fileURLToPath(import.meta.url)), "../..");
const now = new Date("2026-02-01T12:00:00Z");
const review = { status: "published", reviewerName: "Dr. Test Reviewer", lastReviewed: "2026-01-15", openItems: [] };

/** A throwaway clinic whose details and guides are complete, changed by `edit`. */
async function withClinic(edit, run) {
  const root = mkdtempSync(join(tmpdir(), "aftercare-cards-"));
  try {
    mkdirSync(join(root, "clinics"));
    cpSync(join(repo, "clinics/demo"), join(root, "clinics/demo"), { recursive: true });
    const change = (file, fn) => {
      const path = join(root, "clinics/demo", file);
      const data = JSON.parse(readFileSync(path, "utf8"));
      fn(data);
      writeFileSync(path, JSON.stringify(data));
    };
    change("clinic.json", (c) => {
      c.verificationStatus = "VERIFIED";
      c.name = "Harbor <Family> Dental";
      c.contact.phoneDisplay = "(212) 867-5309";
      c.contact.emergencyPhoneDisplay = "(212) 867-5310";
      c.urls.siteUrl = "https://www.harborfamilydental.com/";
    });
    change("patient-tools/urgent-guidance.json", (u) => (u.review = review));
    for (const f of readdirSync(join(root, "clinics/demo/patient-tools/aftercare"))) change(`patient-tools/aftercare/${f}`, (g) => (g.review = review));
    edit?.(change);
    const out = join(root, "out");
    await run({ out, result: (options = {}) => generateCards({ out, root, now, ...options }) });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("every published guide gets cards whose code opens that guide", () =>
  withClinic(null, async ({ out, result }) => {
    const { problems, guides } = await result();
    assert.deepEqual(problems, []);
    assert.deepEqual(guides.map((g) => g.slug), ["tooth-extraction", "dental-implants", "teeth-whitening", "root-canal-treatment", "dental-fillings", "crowns-and-bridges", "dentures", "gum-disease-treatment", "veneers-and-bonding"]);
    for (const { slug } of guides) {
      const url = `https://www.harborfamilydental.com/aftercare/${slug}`;
      assert.equal(readQr(readFileSync(join(out, slug, `${slug}-qr.png`))), url);
      const { svg } = await createQr(url);
      for (const file of [`${slug}-qr.svg`, "card.html", "sheet-a4.html", "sheet-letter.html"]) assert.ok(readFileSync(join(out, slug, file), "utf8").includes(svg.trim()), file);
      const card = readFileSync(join(out, slug, "card.html"), "utf8").replaceAll("<wbr>", "");
      for (const text of ["(212) 867-5309", "(212) 867-5310", "Scan for your day-by-day recovery guide", `harborfamilydental.com/aftercare/${slug}`]) assert.ok(card.includes(text), text);
      assert.ok(!card.includes("<Family>") && !card.includes("SAMPLE"));
      assert.equal(readFileSync(join(out, slug, "sheet-a4.html"), "utf8").split('class="card"').length - 1, 10);
    }
  }));

test("nothing is printed until the clinic's details are final", async () => {
  const cases = {
    "not verified": (c) => (c.verificationStatus = "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION"),
    "placeholder name": (c) => (c.name = "[Dental Clinic Name]"),
    "made-up phone": (c) => (c.contact.phoneDisplay = "(555) 234-5678"),
    "made-up after-hours phone": (c) => (c.contact.emergencyPhoneDisplay = "(212) 555-0142"),
    localhost: (c) => (c.urls.siteUrl = "http://localhost:3001"),
    "preview address": (c) => (c.urls.siteUrl = "https://kind-island-12.6.azurestaticapps.net"),
  };
  for (const [name, edit] of Object.entries(cases)) {
    await withClinic((change) => change("clinic.json", edit), async ({ out, result }) => {
      const { problems } = await result();
      assert.equal(problems.length, 1, name);
      assert.deepEqual(readdirSync(out), ["index.html"], name);
    });
  }
  await withClinic((change) => change("patient-tools/settings.json", (s) => (s.tools.aftercare = false)), async ({ out, result }) => {
    await result();
    assert.deepEqual(readdirSync(out), ["index.html"]);
  });
});

test("guides that aren't approved get no cards", async () => {
  for (const change of [{ status: "draft" }, { status: "reviewed" }, { reviewerName: "[Dentist name]" }, { lastReviewed: "2030-01-01" }, { openItems: ["Confirm this"] }]) {
    await withClinic((edit) => edit("patient-tools/aftercare/tooth-extraction.json", (g) => (g.review = { ...review, ...change })), async ({ out, result }) => {
      await result();
      assert.equal(existsSync(join(out, "tooth-extraction")), false, JSON.stringify(change));
      assert.equal(existsSync(join(out, "dental-implants", "card.html")), true);
    });
  }
  await withClinic((edit) => edit("patient-tools/urgent-guidance.json", (u) => (u.review = { ...review, status: "draft" })), async ({ out, result }) => {
    await result();
    assert.deepEqual(readdirSync(out), ["index.html"]);
  });
});

test("previews are marked as samples and include no bare codes", () =>
  withClinic((edit) => edit("clinic.json", (c) => (c.name = "[Dental Clinic Name]")), async ({ out, result }) => {
    await result({ preview: true });
    const files = readdirSync(join(out, "tooth-extraction")).sort();
    assert.deepEqual(files, ["sample-card.html", "sample-sheet-a4.html", "sample-sheet-letter.html"]);
    for (const f of files) assert.match(readFileSync(join(out, "tooth-extraction", f), "utf8"), /DO NOT PRINT/);
  }));

test("only a clinic's own https address is accepted", () => {
  for (const url of ["https://www.harborfamilydental.com", "https://harborfamilydental.com/", "https://example-dental.com", "https://clinic.co.uk/site"]) assert.equal(siteUrlProblem(url), null, url);
  for (const url of [
    "", "[website]", "harbordental.com", "http://harbordental.com", "http://localhost:3000", "https://localhost", "https://127.0.0.1", "https://[::1]", "https://192.168.1.20",
    "https://mac.local", "https://clinic.vercel.app", "https://clinic.netlify.app", "https://x.azurestaticapps.net", "https://clinic.github.io", "https://abc.ngrok-free.app",
    "https://www.example.com", "https://intranet", "https://harbordental.com:8443", "https://harbordental.com?preview=1", "https://harbordental.com/#x", "https://user:pw@harbordental.com",
  ]) assert.ok(siteUrlProblem(url), url);
});

test("codes are large enough to scan, and long addresses are refused", async () => {
  assert.ok((await createQr(guideUrl("https://www.a-fairly-long-family-dental-name.com", "orthodontic-treatment"))).moduleMm >= MIN_MODULE_MM);
  await assert.rejects(createQr(guideUrl("https://www.harborfamilydental.com", "a".repeat(400))), /too long/);
});
