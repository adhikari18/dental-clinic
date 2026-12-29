/**
 * What may be printed. A card can stay in a drawer for years, so nothing is printed
 * until the guide, the clinic's details and the address are all final. No dependencies.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { hasPlaceholder, reviewProblems } from "../../templates/editorial/src/lib/patient-tools/review.mjs";

/** Addresses that serve test or preview copies of a site, never a clinic's own. */
const TEMPORARY_HOSTS =
  /(^|\.)(localhost|local|test|invalid|internal|example|example\.(com|org|net)|azurestaticapps\.net|azurewebsites\.net|vercel\.app|netlify\.app|pages\.dev|workers\.dev|github\.io|web\.app|firebaseapp\.com|herokuapp\.com|onrender\.com|ngrok(-free)?\.(io|app|dev)|trycloudflare\.com)$/;

/** Why cards can't use this website address, or null when they can. */
export function siteUrlProblem(value) {
  if (hasPlaceholder(value)) return "The website address in clinic.json is still a placeholder.";
  let url;
  try {
    url = new URL(value);
  } catch {
    return `The website address in clinic.json (${value}) isn't a full address such as https://www.yourclinic.com.`;
  }
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (url.protocol !== "https:") return `The website address (${value}) must start with https://.`;
  if (url.username || url.password || url.search || url.hash || url.port) return `The website address (${value}) must not have a port, sign-in, ? or # part.`;
  if (!host.includes(".") || host.includes(":") || /^[\d.]+$/.test(host) || TEMPORARY_HOSTS.test(host)) {
    return `The website address (${value}) is a local, preview or example address, not the clinic's own.`;
  }
  return null;
}

/** 555 area codes and 555-01xx numbers are made up. */
const madeUpNumber = (value) => {
  const digits = String(value ?? "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return digits.length < 7 || /^555\d{7}$/.test(digits) || /^\d{3}55501\d{2}$/.test(digits);
};

/** Problems with the clinic's own details. These stop every card. */
export function clinicProblems(clinic, afterHoursPhone, showAfterHours) {
  const problems = [];
  if (clinic.verificationStatus !== "VERIFIED") problems.push("The clinic's details in clinic.json aren't marked VERIFIED.");
  if (hasPlaceholder(clinic.name)) problems.push("The clinic's name in clinic.json is still a placeholder.");
  if (hasPlaceholder(clinic.contact.phoneDisplay) || madeUpNumber(clinic.contact.phoneDisplay)) {
    problems.push(`The clinic's phone number (${clinic.contact.phoneDisplay}) is a placeholder.`);
  }
  if (showAfterHours && (hasPlaceholder(afterHoursPhone) || madeUpNumber(afterHoursPhone))) {
    problems.push(`The after-hours number (${afterHoursPhone}) is a placeholder.`);
  }
  const url = siteUrlProblem(clinic.urls.siteUrl);
  return url ? [...problems, url] : problems;
}

/** Problems with one guide. These stop its cards. */
export function guideProblems(guide, urgentReview, now = new Date()) {
  const problems = [];
  if (guide.review.status !== "published") problems.push(`The guide is "${guide.review.status}". Only published guides can be printed.`);
  problems.push(...reviewProblems(guide.review, now).map((p) => `The guide still needs ${p}.`));
  if (hasPlaceholder(guide.treatmentName)) problems.push("The treatment name is a placeholder.");
  if (urgentReview.status !== "published") problems.push("The urgent care guidance shown with every guide isn't published.");
  return problems;
}

/** The address behind a guide's QR code. It holds nothing about the patient. */
export const guideUrl = (siteUrl, slug) => `${siteUrl.replace(/\/+$/, "")}/aftercare/${slug}`;

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

/** Everything the cards show, with the reasons any of them can't be printed yet. */
export function loadCards(root, now = new Date()) {
  const demo = join(root, "clinics/demo");
  const tools = join(demo, "patient-tools");
  const clinic = readJson(join(demo, "clinic.json"));
  const settings = readJson(join(tools, "settings.json"));
  const urgent = readJson(join(tools, "urgent-guidance.json"));
  const showAfterHours = settings.aftercareCards.showAfterHours !== false;
  const afterHoursPhone = settings.afterHours.phone || clinic.contact.emergencyPhoneDisplay;
  const problems = clinicProblems(clinic, afterHoursPhone, showAfterHours);
  if (!settings.tools.aftercare) problems.push("Aftercare guides are turned off in the patient tools settings.");

  const folder = join(tools, "aftercare");
  const files = existsSync(folder) ? readdirSync(folder).filter((f) => /^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(f)) : [];
  const guides = files
    .map((file) => ({ slug: file.slice(0, -5), ...readJson(join(folder, file)) }))
    .sort((a, b) => a.order - b.order)
    .map((g) => ({ slug: g.slug, treatment: g.treatmentName, url: guideUrl(clinic.urls.siteUrl, g.slug), problems: guideProblems(g, urgent.review, now) }));

  return {
    clinic: {
      name: clinic.name,
      phone: clinic.contact.phoneDisplay,
      afterHours: showAfterHours ? afterHoursPhone : "",
      callToAction: settings.aftercareCards.callToAction || "Scan for your day-by-day recovery guide",
      logo: settings.aftercareCards.logo || "",
    },
    problems,
    guides,
  };
}
