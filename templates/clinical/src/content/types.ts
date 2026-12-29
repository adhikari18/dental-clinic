export type VerificationStatus =
  | "VERIFIED"
  | "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION";

export interface OfficeHoursItem {
  days: string;
  hours: string;
  schemaDays: string[];
  opens?: string;
  closes?: string;
  isClosed?: boolean;
}

export interface DentistProfileData {
  id: string;
  name: string;
  credentials: string;
  role: string;
  image: string;
  imageAlt: string;
  shortBio: string;
  fullBio: string[];
  philosophyQuote: string;
  education: {
    degree: string;
    institution: string;
    note?: string;
  }[];
  memberships: string[];
  clinicalFocus: string[];
  verificationStatus: VerificationStatus;
}

export interface TeamMemberData {
  id: string;
  name: string;
  role: string;
  credentials?: string;
  bio: string;
  verificationStatus: VerificationStatus;
}

export type ServiceCategorySlug =
  | "general-preventive"
  | "restorative"
  | "cosmetic"
  | "additional-specialty";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface DentalServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategorySlug;
  categoryLabel: string;
  isFeaturedOnHome?: boolean;
  isOffered: boolean; // Controls whether the clinic offers this treatment
  iconName: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroTagline: string;
  patientFriendlyIntro: string[];
  whoMayBenefit: string[];
  symptomsOrReasons: string[];
  whatToExpect: ServiceStep[];
  benefits: string[];
  considerations: string[];
  recoveryAndAftercare: string[];
  costAndInsuranceNote: string;
  faqs: ServiceFAQ[];
  relatedServiceSlugs: string[];
  clinicalReviewerId: string;
  lastClinicallyReviewed: string;
}

export interface BlogArticleData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category:
    | "Preventive Care"
    | "Restorative Dentistry"
    | "Cosmetic Dentistry"
    | "Emergency Care"
    | "Patient Education";
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  authorId: string;
  reviewerId: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bulletPoints?: string[];
    comparisonTable?: {
      caption: string;
      headers: string[];
      rows: string[][];
    };
  }[];
  faqs: ServiceFAQ[];
  relatedServiceSlugs: string[];
  relatedArticleSlugs: string[];
}

export interface TestimonialData {
  id: string;
  patientIdentifier: string;
  treatmentContext: string;
  quote: string;
  sourceLabel: string;
  verificationStatus: VerificationStatus;
  consentConfirmed: boolean;
}

export interface SmileGalleryCase {
  id: string;
  title: string;
  category: "Cosmetic" | "Restorative" | "Orthodontic";
  concern: string;
  solution: string;
  duration: string;
  proceduresSlug: string[];
  beforeDescription: string;
  afterDescription: string;
  clinicalNotes: string;
  patientConsentVerified: boolean;
  verificationStatus: VerificationStatus;
}

export interface GeneralFAQ {
  category: string;
  question: string;
  answer: string;
}

export interface InsuranceAndFinancingData {
  verificationNote: string;
  acceptsMostPPO: boolean;
  ppoProviders: string[];
  paymentMethods: string[];
  membershipPlan: {
    name: string;
    status: VerificationStatus;
    adultAnnualFee: string;
    childAnnualFee: string;
    perioAnnualFee: string;
    benefits: string[];
  };
}

export interface SpecialOfferData {
  id: string;
  title: string;
  subtitle: string;
  priceDisplay: string;
  description: string;
  includedItems: string[];
  termsAndConditions: string;
  validThrough: string;
  isVerifiedActive: boolean;
  verificationStatus: VerificationStatus;
}

