import clinicJson from "@clinic/clinic.json";
import hoursJson from "@clinic/hours.json";
import insuranceJson from "@clinic/insurance.json";
import teamJson from "@clinic/team.json";
import reviewsJson from "@clinic/reviews.json";
import galleryJson from "@clinic/smile-gallery.json";
import offersJson from "@clinic/offers.json";
import faqsJson from "@clinic/faqs.json";
import {
  bool,
  ID_PATTERN,
  list,
  matching,
  obj,
  oneOf,
  optStr,
  str,
  text,
  textList,
  TIME_PATTERN,
  uniqueIds,
  type Json,
} from "./parse";
import type {
  DentistProfileData,
  GeneralFAQ,
  InsuranceAndFinancingData,
  OfficeHoursItem,
  SmileGalleryCase,
  SpecialOfferData,
  TeamMemberData,
  TestimonialData,
  VerificationStatus,
} from "./types";

/**
 * CLINIC CONTENT
 * ----------------------------------------------------------------------------
 * The content lives in clinics/demo/ as JSON (the `@clinic` path in tsconfig.json):
 *   - clinic.json holds the practice identity (name, address, contact, links). Developers
 *     edit it directly so it stays consistent with the Google Business Profile.
 *   - hours, insurance, team, reviews, smile gallery, offers and FAQs are edited by clinic
 *     staff in the CMS at /admin/ and checked here while the site builds.
 * Fields not yet confirmed by the practice owner stay tagged
 * `verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION"`.
 */

const STATUSES: readonly VerificationStatus[] = ["VERIFIED", "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION"];
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const GALLERY_CATEGORIES = ["Cosmetic", "Restorative", "Orthodontic"] as const;

const status = (o: Json, where: string) => oneOf(o, "verificationStatus", where, STATUSES);
const id = (o: Json, where: string) => matching(o, "id", where, ID_PATTERN, "lowercase letters, numbers and dashes");

function parseHours(value: unknown, where: string): OfficeHoursItem {
  const o = obj(value, where);
  const isClosed = bool(o, "isClosed", where);
  return {
    days: str(o, "days", where),
    hours: str(o, "hours", where),
    schemaDays: list(o, "schemaDays", where, (day, at) => {
      if (!WEEKDAYS.includes(day as (typeof WEEKDAYS)[number])) throw new Error(`Content error in ${at}: expected a weekday.`);
      return day as string;
    }),
    // Opening times feed Google's structured data, so open days need both.
    ...(isClosed
      ? { isClosed }
      : {
          opens: matching(o, "opens", where, TIME_PATTERN, "a 24-hour time such as 07:30"),
          closes: matching(o, "closes", where, TIME_PATTERN, "a 24-hour time such as 17:00"),
        }),
  };
}

function parseInsurance(value: unknown, where: string): InsuranceAndFinancingData {
  const o = obj(value, where);
  const plan = obj(o.membershipPlan, `${where}.membershipPlan`);
  const planAt = `${where}.membershipPlan`;
  return {
    verificationNote: str(o, "verificationNote", where),
    acceptsMostPPO: bool(o, "acceptsMostPPO", where),
    ppoProviders: textList(o, "ppoProviders", where),
    paymentMethods: textList(o, "paymentMethods", where),
    membershipPlan: {
      name: str(plan, "name", planAt),
      status: oneOf(plan, "status", planAt, STATUSES),
      adultAnnualFee: str(plan, "adultAnnualFee", planAt),
      childAnnualFee: str(plan, "childAnnualFee", planAt),
      perioAnnualFee: str(plan, "perioAnnualFee", planAt),
      benefits: textList(plan, "benefits", planAt),
    },
  };
}

function parseDentist(value: unknown, where: string): DentistProfileData {
  const o = obj(value, where);
  return {
    id: id(o, where),
    name: str(o, "name", where),
    credentials: str(o, "credentials", where),
    role: str(o, "role", where),
    image: str(o, "image", where),
    imageAlt: str(o, "imageAlt", where),
    shortBio: str(o, "shortBio", where),
    fullBio: textList(o, "fullBio", where),
    philosophyQuote: str(o, "philosophyQuote", where),
    education: list(o, "education", where, (entry, at) => {
      const e = obj(entry, at);
      const note = optStr(e, "note", at);
      return { degree: str(e, "degree", at), institution: str(e, "institution", at), ...(note ? { note } : {}) };
    }),
    memberships: textList(o, "memberships", where),
    clinicalFocus: textList(o, "clinicalFocus", where),
    verificationStatus: status(o, where),
  };
}

function parseStaff(value: unknown, where: string): TeamMemberData {
  const o = obj(value, where);
  const credentials = optStr(o, "credentials", where);
  return {
    id: id(o, where),
    name: str(o, "name", where),
    role: str(o, "role", where),
    ...(credentials ? { credentials } : {}),
    bio: str(o, "bio", where),
    verificationStatus: status(o, where),
  };
}

function parseTestimonial(value: unknown, where: string): TestimonialData {
  const o = obj(value, where);
  return {
    id: id(o, where),
    patientIdentifier: str(o, "patientIdentifier", where),
    treatmentContext: str(o, "treatmentContext", where),
    quote: str(o, "quote", where),
    sourceLabel: str(o, "sourceLabel", where),
    verificationStatus: status(o, where),
    consentConfirmed: bool(o, "consentConfirmed", where),
  };
}

function parseGalleryCase(value: unknown, where: string): SmileGalleryCase {
  const o = obj(value, where);
  return {
    id: id(o, where),
    title: str(o, "title", where),
    category: oneOf(o, "category", where, GALLERY_CATEGORIES),
    concern: str(o, "concern", where),
    solution: str(o, "solution", where),
    duration: str(o, "duration", where),
    proceduresSlug: textList(o, "proceduresSlug", where),
    beforeDescription: str(o, "beforeDescription", where),
    afterDescription: str(o, "afterDescription", where),
    clinicalNotes: str(o, "clinicalNotes", where),
    patientConsentVerified: bool(o, "patientConsentVerified", where),
    verificationStatus: status(o, where),
  };
}

function parseOffer(value: unknown, where: string): SpecialOfferData {
  const o = obj(value, where);
  return {
    id: id(o, where),
    title: str(o, "title", where),
    subtitle: str(o, "subtitle", where),
    priceDisplay: str(o, "priceDisplay", where),
    description: str(o, "description", where),
    includedItems: textList(o, "includedItems", where),
    termsAndConditions: str(o, "termsAndConditions", where),
    validThrough: str(o, "validThrough", where),
    isVerifiedActive: bool(o, "isVerifiedActive", where),
    verificationStatus: status(o, where),
  };
}

function parseFaq(value: unknown, where: string): GeneralFAQ {
  const o = obj(value, where);
  return { category: str(o, "category", where), question: str(o, "question", where), answer: str(o, "answer", where) };
}

const team = obj(teamJson, "team.json");

export const clinicConfig = {
  ...clinicJson,
  verificationStatus: oneOf(clinicJson, "verificationStatus", "clinic.json", STATUSES),
  urls: {
    ...clinicJson.urls,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || text(clinicJson.urls.siteUrl, "clinic.json.urls.siteUrl"),
    externalSchedulerUrl: process.env.NEXT_PUBLIC_EXTERNAL_SCHEDULER_URL || clinicJson.urls.externalSchedulerUrl,
  },
  hours: list(obj(hoursJson, "hours.json"), "hours", "hours.json", parseHours),
  insuranceAndFinancing: parseInsurance(insuranceJson, "insurance.json"),
};

export const dentists: DentistProfileData[] = uniqueIds(list(team, "dentists", "team.json", parseDentist), "team.json.dentists");

export const teamMembers: TeamMemberData[] = uniqueIds(list(team, "staff", "team.json", parseStaff), "team.json.staff");

/**
 * PATIENT TESTIMONIALS
 * Per clinical and SEO guidelines, never fabricate review ratings or star counts in
 * JSON-LD schema. Publish only written, consented patient feedback.
 */
export const testimonials: TestimonialData[] = uniqueIds(
  list(obj(reviewsJson, "reviews.json"), "testimonials", "reviews.json", parseTestimonial),
  "reviews.json.testimonials"
);

export const smileGalleryCases: SmileGalleryCase[] = uniqueIds(
  list(obj(galleryJson, "smile-gallery.json"), "cases", "smile-gallery.json", parseGalleryCase),
  "smile-gallery.json.cases"
);

export const specialOffers: SpecialOfferData[] = uniqueIds(
  list(obj(offersJson, "offers.json"), "offers", "offers.json", parseOffer),
  "offers.json.offers"
);

export const generalFaqs: GeneralFAQ[] = list(obj(faqsJson, "faqs.json"), "faqs", "faqs.json", parseFaq);
