import {
  DentistProfileData,
  OfficeHoursItem,
  SmileGalleryCase,
  SpecialOfferData,
  TeamMemberData,
  TestimonialData,
  VerificationStatus,
} from "./types";

/**
 * CENTRALIZED CLINIC CONFIGURATION
 * ----------------------------------------------------------------------------
 * Update this single file with the clinic's verified details before production launch.
 * Any fields not yet confirmed by the practice owner are explicitly tagged with
 * `verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION"` so no unverified
 * claims, ratings, or credentials are misrepresented.
 */
export const clinicConfig = {
  verificationStatus:
    "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION" as VerificationStatus,

  // Primary NAP (Name, Address, Phone) - Keep 100% consistent with Google Business Profile
  name: "[Dental Clinic Name]",
  legalName: "[Dental Clinic Name], PLLC",
  tagline: "Modern Family & Cosmetic Dentistry",
  city: "[City]",
  state: "[State]",
  stateAbbr: "[ST]",
  cityState: "[City, State]",
  neighborhood: "[Neighborhood]",
  nearbyNeighborhoods: [
    "Downtown [City]",
    "North [City] District",
    "Westside Historic District",
    "Oak Creek Estates",
    "Riverside Commons",
  ],

  address: {
    street: "[1200 Wellness Way, Suite 200]",
    city: "[City]",
    state: "[State]",
    postalCode: "[00000]",
    fullFormatted: "[1200 Wellness Way, Suite 200, City, State 00000]",
    landmarkNote:
      "Located on the second floor of the Atrium Medical & Wellness Building, two blocks east of Central Park.",
    parkingNote:
      "Complimentary reserved patient parking is available in the surface lot directly behind our building, with step-free elevator access to Suite 200.",
    transitNote:
      "Accessible via Metro Bus Lines 4 and 12 (Wellness Way Stop) with covered drop-off at the main lobby.",
  },

  GeoCoordinates: {
    // Update with exact latitude/longitude of the physical practice
    latitude: "30.2672",
    longitude: "-97.7431",
  },

  contact: {
    phoneDisplay: "(555) 234-5678",
    phoneHref: "tel:+15552345678",
    emergencyPhoneDisplay: "(555) 234-5679",
    emergencyNote:
      "Active patients experiencing severe dental pain, swelling, or trauma after hours can reach our on-call clinical line.",
    email: "care@exampledentalclinic.com",
    fax: "(555) 234-5680",
  },

  urls: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.vancedentalstudio.com",
    googleMapsDirections:
      "https://maps.google.com/?q=1200+Wellness+Way+Suite+200",
    googleBusinessProfile: "https://www.google.com/maps",
    externalSchedulerUrl: process.env.NEXT_PUBLIC_EXTERNAL_SCHEDULER_URL || "",
    social: {
      instagram: "https://www.instagram.com/",
      facebook: "https://www.facebook.com/",
      linkedin: "https://www.linkedin.com/",
    },
  },

  hours: [
    {
      days: "Monday – Thursday",
      hours: "7:30 AM – 5:00 PM",
      schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "07:30",
      closes: "17:00",
    },
    {
      days: "Friday",
      hours: "8:00 AM – 2:00 PM",
      schemaDays: ["Friday"],
      opens: "08:00",
      closes: "14:00",
    },
    {
      days: "Saturday – Sunday",
      hours: "Closed (Emergency On-Call for Existing Patients)",
      schemaDays: ["Saturday", "Sunday"],
      isClosed: true,
    },
  ] as OfficeHoursItem[],

  // Verified Trust & Practice Highlights (No fabricated award counts or star ratings)
  trustIndicators: [
    {
      label: "Evidence-Based Clinical Care",
      detail: "Comprehensive preventive, restorative & cosmetic treatment",
    },
    {
      label: "Digital Diagnostic Precision",
      detail: "Low-radiation 3D CBCT imaging & intraoral optical scanners",
    },
    {
      label: "Transparent Treatment Plans",
      detail: "Upfront written fee & insurance estimates before every visit",
    },
    {
      label: "Comfort-First Environment",
      detail: "Unhurried appointments, gentle technique & sedation options",
    },
  ],

  // Insurance & Payment Configuration
  insuranceAndFinancing: {
    verificationNote:
      "Below is our sample list of PPO dental insurance plans commonly accepted. Please verify your exact group plan with our patient care coordinator prior to treatment.",
    acceptsMostPPO: true,
    ppoProviders: [
      "Delta Dental PPO & Premier",
      "Cigna Dental PPO",
      "Aetna Extend & PPO",
      "MetLife PDP Plus",
      "Guardian DentalGuard Preferred",
      "UnitedHealthcare Dental PPO",
      "BlueCross BlueShield Dental",
      "Principal Dental PPO",
    ],
    paymentMethods: [
      "All major credit and debit cards (Visa, Mastercard, American Express, Discover)",
      "Health Savings Accounts (HSA) & Flexible Spending Accounts (FSA)",
      "In-House Preventive Membership Plan for uninsured individuals and families",
      "Flexible monthly payment plans via third-party healthcare financing (subject to credit approval)",
    ],
    membershipPlan: {
      name: "In-House Wellness Membership Plan",
      status: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION" as VerificationStatus,
      adultAnnualFee: "$395 / year",
      childAnnualFee: "$295 / year",
      perioAnnualFee: "$595 / year",
      benefits: [
        "Two comprehensive preventive cleanings and exams per year",
        "All routine digital checkup X-rays and annual oral cancer screening",
        "One emergency exam and diagnostic X-ray per year if needed",
        "15% courtesy reduction on restorative and cosmetic treatments",
        "No annual maximums, deductibles, waiting periods, or pre-authorizations",
      ],
    },
  },

  technologyHighlights: [
    {
      name: "3D Cone Beam Computed Tomography (CBCT)",
      summary:
        "High-definition three-dimensional imaging of teeth, bone volume, nerve pathways, and airway structures for precise dental implant and endodontic planning.",
      patientBenefit:
        "Ultra-low radiation exposure with immediate visual clarity during your consultation.",
    },
    {
      name: "Digital Intraoral Optical Scanning",
      summary:
        "Fast, high-accuracy 3D optical impressions replace traditional goopy impression trays for crowns, veneers, night guards, and clear aligners.",
      patientBenefit:
        "Zero gag reflex discomfort and superior marginal fit for restorations.",
    },
    {
      name: "Intraoral HD Cameras",
      summary:
        "Pen-sized high-resolution cameras allow you to see exactly what the dentist sees on a chairside monitor.",
      patientBenefit:
        "Co-diagnostic transparency—never feel left in the dark about why a treatment is recommended.",
    },
    {
      name: "Hospital-Grade Sterilization & Waterline Filtration",
      summary:
        "Closed-loop distilled water delivery systems and Class-B steam autoclaves with weekly biological spore testing.",
      patientBenefit:
        "Exceeds CDC, OSHA, and ADA infection control standards for every patient visit.",
    },
  ],
};

export const dentists: DentistProfileData[] = [
  {
    id: "dr-lead-dentist",
    name: "Dr. Elena Vance, DDS",
    credentials: "DDS — Lead Family & Cosmetic Dentist",
    role: "Founder & Clinical Director",
    image: "/images/dentist-portrait.jpg",
    imageAlt:
      "Portrait of Dr. Elena Vance, DDS in the sunlit consultation studio at [Dental Clinic Name]",
    shortBio:
      "Dedicated to conservative, minimally invasive dentistry that preserves natural tooth structure while restoring lifelong function and confidence.",
    fullBio: [
      "Dr. Elena Vance founded [Dental Clinic Name] in [City, State] with a clear vision: to replace the rushed, impersonal clinical atmosphere of traditional dental offices with a calm, transparent, and deeply respectful patient experience.",
      "Combining evidence-based restorative protocols with an eye for natural facial esthetics, Dr. Vance takes time to listen to every patient's goals, health history, and comfort preferences before recommending a tailored care plan.",
      "Please note: Replace this sample biography, alma mater, and continuing education fellowships in src/content/clinicConfig.ts with the verified credentials of the practicing dentist(s) prior to launch.",
    ],
    philosophyQuote:
      "Great dentistry begins with listening. When patients feel unhurried, informed, and genuinely cared for, achieving a healthy, lasting smile becomes a collaborative partnership.",
    education: [
      {
        degree: "Doctor of Dental Surgery (DDS)",
        institution: "[Verified Dental School Name — Update in clinicConfig.ts]",
        note: "Requires clinic verification before live publication",
      },
      {
        degree: "Advanced Education in General Dentistry (AEGD) / Residency",
        institution: "[Verified Residency Program — Update in clinicConfig.ts]",
      },
      {
        degree: "Bachelor of Science in Human Biology",
        institution: "[Verified Undergraduate University]",
      },
    ],
    memberships: [
      "American Dental Association (ADA) — [Verify Membership Status]",
      "[State] Dental Association — [Verify Membership Status]",
      "Academy of General Dentistry (AGD) — [Verify Membership Status]",
    ],
    clinicalFocus: [
      "Biomimetic & Conservative Restorative Dentistry",
      "Natural-Looking Porcelain Veneers & Aesthetic Bonding",
      "Implant Restoration & Full-Mouth Rehabilitation",
      "Dental Anxiety Management & Comfort-Focused Care",
    ],
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
];

export const teamMembers: TeamMemberData[] = [
  {
    id: "team-hygienist-1",
    name: "Claire Sterling, RDH",
    role: "Lead Registered Dental Hygienist",
    credentials: "RDH, BS",
    bio: "Specializes in gentle periodontal therapy, preventive education, and helping anxious patients feel completely at ease during routine cleanings. [Sample profile — replace with verified clinic staff]",
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
  {
    id: "team-coordinator-1",
    name: "Marcus Chen",
    role: "Patient Care & Insurance Coordinator",
    bio: "Helps patients navigate dental insurance benefits, transparent treatment estimates, and flexible scheduling with clarity and warmth. [Sample profile — replace with verified clinic staff]",
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
  {
    id: "team-assistant-1",
    name: "Sofia Ramirez, RDA",
    role: "Lead Registered Dental Assistant",
    credentials: "RDA",
    bio: "Oversees chairside comfort, digital 3D scanning, and our hospital-grade sterilization protocols. [Sample profile — replace with verified clinic staff]",
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
];

/**
 * PATIENT TESTIMONIALS
 * Note: Per clinical and SEO guidelines, never fabricate review ratings or star counts
 * in JSON-LD schema. These entries are explicitly marked as sample placeholders to be
 * replaced exclusively with written, consented patient feedback or verified Google Business Profile embeds.
 */
export const testimonials: TestimonialData[] = [
  {
    id: "testimonial-1",
    patientIdentifier: "Verified Patient Feedback Slot #1",
    treatmentContext: "New Patient Comprehensive Exam & Cleaning",
    quote:
      "I had avoided the dentist for years due to past anxiety. From the calm reception area to the way the doctor explained my digital X-rays without any pressure or judgment, this was the most comfortable healthcare experience I have ever had.",
    sourceLabel: "Template Preview — Replace with Consented Patient Review",
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
    consentConfirmed: false,
  },
  {
    id: "testimonial-2",
    patientIdentifier: "Verified Patient Feedback Slot #2",
    treatmentContext: "Restorative Porcelain Crown & Bite Adjustment",
    quote:
      "Using the 3D digital scanner meant no messy impression putty, and my new crown matched my natural teeth effortlessly. I also appreciated receiving a clear, itemized breakdown of my insurance coverage before we started.",
    sourceLabel: "Template Preview — Replace with Consented Patient Review",
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
    consentConfirmed: false,
  },
  {
    id: "testimonial-3",
    patientIdentifier: "Verified Patient Feedback Slot #3",
    treatmentContext: "Same-Day Emergency Toothache Care",
    quote:
      "When I cracked a molar on a Tuesday morning, the team worked me into the schedule the same day, relieved my pain immediately, and walked me through all my options clearly.",
    sourceLabel: "Template Preview — Replace with Consented Patient Review",
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
    consentConfirmed: false,
  },
];

export const smileGalleryCases: SmileGalleryCase[] = [
  {
    id: "case-1",
    title: "Conservative Porcelain Veneers & Enamel Brightening",
    category: "Cosmetic",
    concern:
      "Worn incisal edges, developmental enamel discoloration, and slight asymmetry across the upper four front teeth.",
    solution:
      "In-office professional whitening followed by four ultra-thin, minimally prepped feldspathic porcelain veneers custom-layered to match natural translucency.",
    duration: "3 Weeks (2 Clinical Visits)",
    proceduresSlug: ["porcelain-veneers", "teeth-whitening"],
    beforeDescription:
      "Uneven edge wear and intrinsic shade discrepancy on maxillary incisors.",
    afterDescription:
      "Harmonious tooth proportions, natural incisal translucency, and balanced gingival symmetry.",
    clinicalNotes:
      "Patient HIPAA consent required prior to displaying clinical photography. Replace placeholder card with consented patient before/after photographs.",
    patientConsentVerified: false,
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
  {
    id: "case-2",
    title: "Single-Tooth Dental Implant & All-Ceramic Crown",
    category: "Restorative",
    concern:
      "Fractured lower first molar that could not be saved with endodontic therapy.",
    solution:
      "Atraumatic extraction with socket preservation, 3D CBCT-guided titanium implant placement, and a custom screw-retained zirconia crown.",
    duration: "4 Months (Including Osseointegration)",
    proceduresSlug: ["dental-implants", "dental-crowns"],
    beforeDescription: "Missing mandibular first molar affecting chewing efficiency.",
    afterDescription:
      "Full occlusal function restored without altering adjacent healthy teeth.",
    clinicalNotes:
      "Patient HIPAA consent required prior to displaying clinical photography.",
    patientConsentVerified: false,
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
  {
    id: "case-3",
    title: "Same-Day Composite Cosmetic Bonding",
    category: "Cosmetic",
    concern:
      "Small midline diastema (gap) and minor chipped corner on upper central incisor.",
    solution:
      "Additive, no-drill nano-hybrid composite bonding sculpted freehand and polished to an enamel-like luster in a single visit.",
    duration: "1 Visit (75 Minutes)",
    proceduresSlug: ["cosmetic-bonding"],
    beforeDescription: "1.5mm midline spacing and mesial corner chip.",
    afterDescription:
      "Seamless closure of spacing with 100% preservation of healthy natural tooth structure.",
    clinicalNotes:
      "Patient HIPAA consent required prior to displaying clinical photography.",
    patientConsentVerified: false,
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
];

export const specialOffers: SpecialOfferData[] = [
  {
    id: "new-patient-preventive-visit",
    title: "New Patient Comprehensive Exam & Digital X-Rays",
    subtitle: "Designed for uninsured patients joining our practice",
    priceDisplay: "[Verify Clinic Fee]",
    description:
      "Start your care with a thorough, unhurried diagnostic consultation, full-mouth digital X-rays, periodontal health charting, oral cancer screening, and a personalized preventive care plan.",
    includedItems: [
      "Comprehensive tooth-by-tooth & gum health examination (ADA D0150)",
      "Full series of low-radiation digital X-rays (ADA D0210 / D0274)",
      "Intraoral HD camera tour & oral cancer screening",
      "Written, transparent treatment and fee consultation",
    ],
    termsAndConditions:
      "Offer valid for new uninsured patients only. Cannot be combined with dental insurance or federal/state healthcare programs. Routine preventive cleaning (D1110) may be scheduled once periodontal health is evaluated. Verify active pricing in clinicConfig.ts before enabling.",
    validThrough: "Ongoing — Subject to Clinic Verification",
    isVerifiedActive: false,
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
  {
    id: "complimentary-second-opinion",
    title: "Second-Opinion Restorative & Implant Consultation",
    subtitle: "Have a treatment plan from another office? Let's review it together.",
    priceDisplay: "Complimentary Review",
    description:
      "Have questions about a recommended crown, root canal, dental implant, or cosmetic treatment plan? Bring your recent X-rays for an honest, pressure-free conversation about your conservative options.",
    includedItems: [
      "20-minute consultation with our lead dentist",
      "Review of existing diagnostic X-rays and treatment plans",
      "Discussion of conservative alternatives and phased sequencing",
    ],
    termsAndConditions:
      "Applies to limited consultation (D9310) when patient provides recent diagnostic X-rays (within 12 months). Additional diagnostic imaging, if clinically necessary, is billed separately with prior consent.",
    validThrough: "Ongoing — Subject to Clinic Verification",
    isVerifiedActive: false,
    verificationStatus: "PLACEHOLDER_REQUIRES_CLINIC_VERIFICATION",
  },
];

export const generalFaqs = [
  {
    category: "New Patients & Appointments",
    question: "What happens during my first dental visit at [Dental Clinic Name]?",
    answer:
      "Your initial visit lasts approximately 60 to 75 minutes so you never feel rushed. We begin by discussing your health history, comfort preferences, and smile goals. Next, we capture low-radiation digital X-rays and intraoral photos, perform a gentle periodontal (gum) evaluation and oral cancer screening, and—in the absence of active gum disease—complete a thorough preventive cleaning. You will see everything on screen and leave with a clear, written care plan.",
  },
  {
    category: "New Patients & Appointments",
    question: "Are you currently accepting new patients and children?",
    answer:
      "Yes! We warmly welcome adults, seniors, and children to our practice in [City, State]. Whether you have kept up with six-month visits or haven't seen a dentist in several years, our team provides a judgment-free, supportive environment.",
  },
  {
    category: "Insurance & Costs",
    question: "Do you accept my dental insurance?",
    answer:
      "We work with most major PPO dental insurance plans and happily file claims on your behalf to maximize your annual benefits. Prior to any restorative or cosmetic treatment, our coordinator performs a complimentary benefits check and provides a clear written estimate of your expected copay.",
  },
  {
    category: "Insurance & Costs",
    question: "What if I do not have dental insurance?",
    answer:
      "You do not need insurance to receive exceptional dental care. We offer an In-House Wellness Membership Plan that covers your routine semi-annual cleanings, exams, and digital X-rays for one transparent annual fee, plus a courtesy reduction on any restorative procedures.",
  },
  {
    category: "Comfort & Anxiety",
    question: "I experience dental anxiety or have sensitive teeth. How can you help?",
    answer:
      "You are not alone—many of our most loyal patients started out feeling nervous. We use topical numbing gels prior to gentle anesthetic delivery, warmed water during cleanings, noise-canceling headphones, and unhurried appointment pacing. We also offer nitrous oxide (laughing gas) and oral conscious sedation for patients who desire deeper relaxation.",
  },
  {
    category: "Emergencies",
    question: "Do you offer same-day emergency dental appointments in [City]?",
    answer:
      "Yes. We reserve dedicated time in our daily schedule for urgent dental needs such as severe toothaches, broken or knocked-out teeth, dental swelling, or lost crowns. Call our office as early in the day as possible so we can prioritize your comfort.",
  },
];

