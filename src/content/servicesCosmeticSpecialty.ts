import { DentalServiceData } from "./types";

export const cosmeticAndSpecialtyServices: DentalServiceData[] = [
  // ============================================================================
  // 3. COSMETIC DENTISTRY
  // ============================================================================
  {
    slug: "teeth-whitening",
    title: "Professional In-Office & Custom Take-Home Teeth Whitening",
    shortTitle: "Teeth Whitening",
    category: "cosmetic",
    categoryLabel: "Cosmetic Dentistry",
    isFeaturedOnHome: false,
    isOffered: true,
    iconName: "Sun",
    metaTitle: "Professional Teeth Whitening in [City, State] | [Dental Clinic Name]",
    metaDescription:
      "Brighten your smile safely by several shades with low-sensitivity professional teeth whitening in [City, State]. In-office and custom take-home whitening options.",
    primaryKeyword: "Teeth Whitening in [City]",
    secondaryKeywords: [
      "Professional dental whitening [City]",
      "In office teeth bleaching [City]",
      "Custom whitening trays [City]",
    ],
    heroTagline:
      "Clinically proven, low-sensitivity enamel brightening tailored to your natural complexion.",
    patientFriendlyIntro: [
      "Over time, coffee, espresso, tea, red wine, dark berries, and natural aging gradually leave microscopic organic pigments embedded inside the pores of your tooth enamel. Over-the-counter whitening strips often slip out of place, irritate gum tissue, and struggle to brighten the curved edges between teeth.",
      "At [Dental Clinic Name] in [City, State], we offer dentist-supervised in-office whitening and precision-fitted custom take-home trays formulated with potassium nitrate and fluoride desensitizers—delivering radiant, even brightness without harsh zingers.",
    ],
    whoMayBenefit: [
      "Adults preparing for a wedding, graduation, professional headshot, or milestone event",
      "Patients with generalized yellow or warm-toned enamel staining from coffee, tea, or aging",
      "Individuals planning porcelain veneers or composite bonding on front teeth who want to brighten their surrounding smile first",
    ],
    symptomsOrReasons: [
      "Dull, yellowed, or stained enamel that does not respond to whitening toothpaste",
      "Desire for an immediate, non-invasive confidence boost",
      "Preparation prior to matching new front crowns or veneers",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "Shade Assessment & Enamel Health Check",
        description:
          "We verify that your teeth and gums are healthy and free of untreated cavities or exposed root sensitivity before applying any whitening gel.",
      },
      {
        stepNumber: 2,
        title: "Protective Gum Barrier & Desensitizing Prep",
        description:
          "For in-office treatment, we paint a light-cured protective shield along your gumline so the concentrated whitening gel only contacts tooth enamel.",
      },
      {
        stepNumber: 3,
        title: "Guided Whitening Cycles or Custom 3D Trays",
        description:
          "We apply professional-strength hydrogen or carbamide peroxide gel in controlled cycles (or fabricate custom 3D-printed trays for gradual home wear).",
      },
      {
        stepNumber: 4,
        title: "Enamel Remineralization & Maintenance Plan",
        description:
          "We finish with a soothing hydroxyapatite/fluoride mineral treatment and provide simple dietary tips for the first 48 hours.",
      },
    ],
    benefits: [
      "Brightens natural tooth enamel noticeably in a single 60-to-75-minute visit or 10-day custom tray regimen",
      "pH-balanced gels with built-in desensitizers protect enamel integrity",
      "Custom-fitted trays keep gel off sensitive gums and allow easy future touch-ups",
    ],
    considerations: [
      "Whitening gels only lighten natural tooth enamel—existing porcelain crowns, veneers, or composite fillings on front teeth will not change shade and may need replacement if you wish them to match your brighter new shade.",
      "Deep intrinsic gray staining (such as tetracycline staining or fluorosis) responds better to porcelain veneers or cosmetic bonding.",
    ],
    recoveryAndAftercare: [
      "Follow a 'white shirt diet' for the first 48 hours after whitening (avoid coffee, red wine, dark berries, soy sauce, and curry) while enamel pores rehydrate.",
      "Use a gentle desensitizing toothpaste (such as Sensodyne Pronamel) for a week prior to and after treatment if your teeth are naturally sensitive to cold.",
    ],
    costAndInsuranceNote:
      "Teeth whitening is an elective cosmetic treatment and is not covered by dental insurance, though we offer transparent flat-rate pricing for both in-office and custom take-home options.",
    faqs: [
      {
        question: "Does professional teeth whitening damage tooth enamel?",
        answer:
          "No. Dentist-supervised, neutral-pH peroxide whitening gels temporarily open microscopic enamel tubules to oxidize organic stain molecules without etching or thinning your enamel.",
      },
      {
        question: "How long do professional teeth whitening results last?",
        answer:
          "Results typically last 1 to 3 years depending on your coffee, tea, or red wine habits. With custom take-home trays, wearing touch-up gel for just one or two evenings every six months after your dental cleaning keeps your smile bright indefinitely.",
      },
    ],
    relatedServiceSlugs: [
      "porcelain-veneers",
      "cosmetic-bonding",
      "dental-exams-and-cleanings",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  {
    slug: "porcelain-veneers",
    title: "Handcrafted Porcelain Veneers",
    shortTitle: "Porcelain Veneers",
    category: "cosmetic",
    categoryLabel: "Cosmetic Dentistry",
    isFeaturedOnHome: true,
    isOffered: true,
    iconName: "Gem",
    metaTitle: "Porcelain Veneers in [City, State] | Custom Natural Smile Design | [Dental Clinic Name]",
    metaDescription:
      "Transform chipped, stained, or uneven front teeth with ultra-thin, natural-looking porcelain veneers in [City, State]. Custom smile design at [Dental Clinic Name].",
    primaryKeyword: "Porcelain Veneers in [City]",
    secondaryKeywords: [
      "Cosmetic dentist veneers [City]",
      "Natural dental veneers [City]",
      "Minimal prep veneers [City]",
    ],
    heroTagline:
      "Ultra-thin, master-crafted ceramic shells designed to look effortlessly natural—never opaque or artificial.",
    patientFriendlyIntro: [
      "The finest porcelain veneers never make someone ask, 'Where did you get your veneers done?' Instead, people simply notice how vibrant, balanced, and confident your smile looks. A porcelain veneer is a wafer-thin shell of custom-layered medical-grade ceramic (often as thin as a contact lens, 0.3mm to 0.5mm) that bonds permanently to the front surface of a tooth.",
      "At [Dental Clinic Name] in [City, State], we reject the bulky, monochromatic 'chiclet' look. Every veneer case begins with facial photography, digital smile design, and a collaborative 'trial smile' preview so you can test-drive the exact length, contour, and natural incisal translucency before your final ceramics are ever bonded.",
    ],
    whoMayBenefit: [
      "Patients with chipped, worn, or shortened front teeth from years of wear",
      "Individuals with deep intrinsic discoloration or uneven enamel texture that whitening cannot resolve",
      "Patients wanting to close gaps (diastemas) or correct minor tooth rotation and asymmetry",
    ],
    symptomsOrReasons: [
      "Chipped, jagged, or translucent biting edges on the upper front teeth",
      "Gaps or black triangles between front teeth",
      "Permanent staining or mismatched old bonding on visible teeth",
      "Small or peg-shaped lateral incisors disrupting smile harmony",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "Smile Design Consultation & Digital Mockup",
        description:
          "We capture studio portraits and a 3D digital scan, designing a customized wax-up model tuned to your lip dynamics, facial symmetry, and personality.",
      },
      {
        stepNumber: 2,
        title: "Enamel-Preserving Preparation & Trial Smile",
        description:
          "Using magnification guides, we conservatively shape the outer enamel and place custom-sculpted prototype veneers ('trial smile') so you can see and approve the shape in real life.",
      },
      {
        stepNumber: 3,
        title: "Master Ceramist Layering",
        description:
          "Our partner master ceramist hand-layers feldspathic or lithium disilicate porcelain with subtle micro-texture and natural light reflection.",
      },
      {
        stepNumber: 4,
        title: "Try-In Approval & Adhesive Bonding",
        description:
          "You inspect the veneers in natural daylight before we permanently bond them into a unified, high-strength structure with your enamel.",
      },
    ],
    benefits: [
      "Custom-tuned shade, surface micro-texture, and incisal translucency that mimic real enamel",
      "Glazed non-porous porcelain resists coffee, tea, and wine stains permanently",
      "Minimally invasive preparation preserves the vast majority of your healthy natural tooth structure",
      "Can simultaneously refine tooth color, length, width, alignment, and symmetry",
    ],
    considerations: [
      "Because a thin layer of outer enamel is typically refined to prevent veneers from looking bulky, porcelain veneers are considered an irreversible restoration.",
      "Patients who clench or grind their teeth at night will receive a custom protective night guard to safeguard their porcelain investment.",
    ],
    recoveryAndAftercare: [
      "Brush with a non-abrasive gel toothpaste and floss daily around your veneers just as you would natural teeth.",
      "Never use your veneered front teeth as tools to tear open plastic packaging, bite fingernails, or crack hard nutshells.",
    ],
    costAndInsuranceNote:
      "Porcelain veneers are generally considered elective cosmetic dentistry by insurance carriers, though we offer flexible monthly financing plans and transparent per-tooth investment breakdowns during your consultation.",
    faqs: [
      {
        question: "How many veneers do I need for a balanced smile?",
        answer:
          "It depends entirely on your goals. Fixing a single peg lateral or two central incisors may only require 1 to 4 veneers, while broadening a full smile corridor typically involves 6 to 10 upper teeth.",
      },
      {
        question: "How long do porcelain veneers last?",
        answer:
          "Well-bonded porcelain veneers placed primarily on enamel can last many years with good home care, regular checkups, and nighttime bruxism protection where needed. Longevity varies by patient.",
      },
    ],
    relatedServiceSlugs: [
      "smile-makeovers",
      "cosmetic-bonding",
      "teeth-whitening",
      "night-guards",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  {
    slug: "cosmetic-bonding",
    title: "Same-Day Cosmetic Dental Bonding",
    shortTitle: "Cosmetic Bonding",
    category: "cosmetic",
    categoryLabel: "Cosmetic Dentistry",
    isFeaturedOnHome: false,
    isOffered: true,
    iconName: "Wand2",
    metaTitle: "Cosmetic Dental Bonding in [City, State] | Fix Chipped Teeth & Gaps | [Dental Clinic Name]",
    metaDescription:
      "Repair chipped front teeth, close small gaps, and reshape uneven edges in a single visit with conservative cosmetic dental bonding in [City, State].",
    primaryKeyword: "Cosmetic Dental Bonding in [City]",
    secondaryKeywords: [
      "Chipped front tooth repair [City]",
      "Dental composite bonding [City]",
      "Close gap between teeth [City]",
    ],
    heroTagline:
      "Artisanal, single-visit composite sculpting that repairs chips and closes small gaps without drilling away healthy enamel.",
    patientFriendlyIntro: [
      "Sometimes a single chipped corner, a slight gap between your front teeth, or one slightly shorter tooth is all that stands between you and complete confidence in your smile. Cosmetic dental bonding is one of the most conservative, cost-effective treatments in modern dentistry.",
      "Using high-luster, multi-opacity nano-ceramic composite resins, Dr. Vance hand-sculpts and layers material directly onto your tooth in a single appointment—frequently without needing any local anesthetic shots or enamel drilling.",
    ],
    whoMayBenefit: [
      "Patients with minor chips or rough incisal edges on their front teeth",
      "Individuals wishing to close a small gap (diastema) between two teeth conservatively",
      "Teens or young adults who want an aesthetic improvement before considering lifelong porcelain veneers",
      "Patients with localized white or brown enamel spots",
    ],
    symptomsOrReasons: [
      "A chipped corner on a front tooth from a glass, fork, or sports mishap",
      "Small spaces between front teeth",
      "Exposed root notches (abfractions) near the gumline causing sensitivity",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "Custom Multi-Shade Mapping",
        description:
          "Natural teeth are slightly more opaque in the center and more translucent at the biting edge; we test small buttons of composite on your hydrated tooth to match both zones.",
      },
      {
        stepNumber: 2,
        title: "Micro-Surface Conditioning",
        description:
          "We gently clean and condition the enamel surface so the adhesive bonds tightly—rarely requiring any drilling or numbing.",
      },
      {
        stepNumber: 3,
        title: "Freehand Anatomical Layering",
        description:
          "Composite resin is sculpted in delicate layers, light-cured, and contoured to match the neighboring tooth.",
      },
      {
        stepNumber: 4,
        title: "Multi-Step Diamond Paste Polishing",
        description:
          "We polish the restoration with graduated diamond discs and pastes until it reflects light exactly like natural tooth enamel.",
      },
    ],
    benefits: [
      "Completed in a single visit (typically 45 to 90 minutes)",
      "Additive and reversible—preserves 100% of your healthy underlying tooth structure",
      "Often requires zero needles or local anesthesia",
      "Significantly lower initial investment than porcelain veneers",
    ],
    considerations: [
      "Composite resin is slightly more porous than glazed laboratory porcelain; over 5 to 8 years, bonding may require occasional repolishing or touch-up if you drink significant coffee or red wine.",
      "For large structural changes across multiple teeth, porcelain veneers offer superior fracture and stain resistance.",
    ],
    recoveryAndAftercare: [
      "There is zero downtime—you can smile, eat, and return to work immediately after your appointment.",
      "Avoid biting directly into very hard foods (like hard candy, ice, or crusty baguette ends) with bonded front edges.",
    ],
    costAndInsuranceNote:
      "When bonding is performed to repair a structural chip or decay, many PPO dental plans provide partial basic restorative coverage. Purely cosmetic reshaping is offered at a transparent per-tooth fee.",
    faqs: [
      {
        question: "Cosmetic bonding vs. porcelain veneers: which is right for me?",
        answer:
          "If you have healthy teeth with 1 to 3 localized chips or a small gap, cosmetic bonding is an ideal, ultra-conservative single-visit solution. If you want to change the shade, length, and symmetry of 6 to 10 teeth with permanent stain resistance, porcelain veneers are more durable long-term.",
      },
    ],
    relatedServiceSlugs: [
      "porcelain-veneers",
      "teeth-whitening",
      "dental-fillings",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  {
    slug: "smile-makeovers",
    title: "Comprehensive Smile Makeovers & Full-Mouth Rehabilitation",
    shortTitle: "Smile Makeovers",
    category: "cosmetic",
    categoryLabel: "Cosmetic Dentistry",
    isFeaturedOnHome: false,
    isOffered: true,
    iconName: "Sparkle",
    metaTitle: "Custom Smile Makeovers in [City, State] | Cosmetic & Restorative Dentistry",
    metaDescription:
      "Combine cosmetic and restorative artistry with a personalized smile makeover in [City, State]. Phased treatment planning for healthy, natural-looking transformations.",
    primaryKeyword: "Smile Makeover in [City]",
    secondaryKeywords: [
      "Full mouth reconstruction [City]",
      "Cosmetic smile design [City]",
      "Comprehensive cosmetic dentist [City]",
    ],
    heroTagline:
      "A thoughtfully sequenced blend of health, function, and natural aesthetics tailored to your face and timeline.",
    patientFriendlyIntro: [
      "A true smile makeover is never a one-size-fits-all package—it is a comprehensive architectural plan that harmonizes gum health, bite balance, and natural tooth aesthetics. Some patients benefit from a simple combination of clear aligners, professional whitening, and conservative edge bonding; others require porcelain veneers, ceramic crowns, and dental implants to rebuild worn or missing teeth.",
      "At [Dental Clinic Name], we begin every smile makeover by establishing rock-solid biological and bite health first, ensuring that your new smile doesn't just look breathtaking in photographs, but feels comfortable and lasts for decades.",
    ],
    whoMayBenefit: [
      "Patients with multiple overlapping concerns—such as worn-down teeth, old mismatched crowns, missing teeth, and discoloration",
      "Individuals whose bite has collapsed over time due to clenching, grinding, or acid erosion",
      "Patients who want a phased master plan that can be completed all at once or gradually over 6 to 18 months",
    ],
    symptomsOrReasons: [
      "Feeling self-conscious or hiding your smile with your hand in photos and conversations",
      "Multiple aging restorations of different shades and materials",
      "Shortened, flattened teeth that make the lower third of the face appear aged",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "Comprehensive Records & Listening Session",
        description:
          "We gather 3D optical scans, digital X-rays, studio portraits, and jaw joint evaluations while listening closely to what you love and what you wish to change.",
      },
      {
        stepNumber: 2,
        title: "3D Digital Smile Blueprint & Wax Preview",
        description:
          "Before touching a single tooth, we create a 3D diagnostic blueprint so you can preview the proposed tooth proportions and phased options.",
      },
      {
        stepNumber: 3,
        title: "Foundation & Alignment Phase",
        description:
          "We address any gum inflammation, decay, or clear aligner positioning first so our cosmetic restorations require minimal tooth preparation.",
      },
      {
        stepNumber: 4,
        title: "Definitive Ceramic & Aesthetic Delivery",
        description:
          "We complete your custom whitening, veneers, crowns, or bonding in a coordinated sequence for seamless shade and bite harmony.",
      },
    ],
    benefits: [
      "Holistic master plan prevents piecemeal dentistry and mismatched shades",
      "Can be sequenced into comfortable phases that fit your schedule and budget",
      "Rebalances your bite to reduce jaw muscle strain and future tooth wear",
    ],
    considerations: [
      "Depending on whether orthodontics (clear aligners) or dental implants are part of your blueprint, a smile makeover can take anywhere from 3 weeks to several months.",
    ],
    recoveryAndAftercare: [
      "We provide a custom night guard upon completion to protect your new restorations while you sleep, along with personalized hygiene maintenance visits.",
    ],
    costAndInsuranceNote:
      "When a smile makeover includes functionally necessary crowns, implants, or fillings, your PPO insurance benefits are applied toward those restorative procedures, while flexible financing is available for cosmetic enhancements.",
    faqs: [
      {
        question: "Can a smile makeover be completed in phases to fit my budget?",
        answer:
          "Absolutely. Once we design the master blueprint for your bite and tooth proportions, we can often prioritize urgent restorative needs first and complete cosmetic veneers or whitening in planned stages.",
      },
    ],
    relatedServiceSlugs: [
      "porcelain-veneers",
      "invisalign-clear-aligners",
      "dental-crowns",
      "teeth-whitening",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  // ============================================================================
  // 4. ADDITIONAL & SPECIALTY SERVICES (Configurable via `isOffered` flag)
  // ============================================================================
  {
    slug: "invisalign-clear-aligners",
    title: "Invisalign® & Clear Aligner Therapy",
    shortTitle: "Invisalign / Clear Aligners",
    category: "additional-specialty",
    categoryLabel: "Orthodontics & Specialty Care",
    isFeaturedOnHome: true,
    isOffered: true,
    iconName: "AlignCenter",
    metaTitle: "Invisalign & Clear Aligners in [City, State] | Discreet Orthodontics | [Dental Clinic Name]",
    metaDescription:
      "Straighten crowded or gapped teeth discreetly with Invisalign and clear aligner therapy in [City, State]. 3D digital outcome simulation and removable comfort.",
    primaryKeyword: "Invisalign in [City]",
    secondaryKeywords: [
      "Clear aligners [City]",
      "Invisible braces for adults [City]",
      "Teeth straightening [City]",
    ],
    heroTagline:
      "Discreet, removable orthodontic aligners that align your smile and optimize your bite without brackets or wires.",
    patientFriendlyIntro: [
      "Straightening your teeth isn't only about aesthetics—crowded, overlapping teeth create tight niches where plaque thrives, while an uneven bite places destructive lateral stress on your front enamel and jaw joints. Clear aligner therapy (including Invisalign®) uses a series of custom-molded, BPA-free medical-grade plastic trays to gently guide your teeth into healthy alignment.",
      "At [Dental Clinic Name] in [City, State], we use our 3D intraoral optical scanner to create a virtual time-lapse simulation of your tooth movement during your very first consultation.",
    ],
    whoMayBenefit: [
      "Adults and older teens with mild-to-moderate crowding, spacing, overbite, or crossbite",
      "Patients who had braces as teenagers and experienced orthodontic relapse after stopping retainer wear",
      "Patients preparing for porcelain veneers or dental implants who need teeth moved into ideal positions first",
    ],
    symptomsOrReasons: [
      "Crowded lower or upper front teeth that are difficult to floss",
      "Spaces or gaps between teeth",
      "Edge-to-edge bite causing chipping along the front teeth",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "3D Digital Scan & Outcome Simulation",
        description:
          "We scan your teeth in minutes—no goopy impressions—and show you a 3D preview of how your teeth will move week by week.",
      },
      {
        stepNumber: 2,
        title: "Custom Aligner Delivery",
        description:
          "We place small, tooth-colored composite attachments where needed and deliver your first sets of smooth, nearly invisible aligners.",
      },
      {
        stepNumber: 3,
        title: "Brief Progress Check-Ins",
        description:
          "You switch to a new set of aligners at home every 1 to 2 weeks and visit our office every 6 to 8 weeks for quick progress checks.",
      },
      {
        stepNumber: 4,
        title: "Custom Retainers to Lock In Your Smile",
        description:
          "Once alignment is complete, we provide custom clear Vivera® or orthodontic retainers so your teeth remain straight for life.",
      },
    ],
    benefits: [
      "Virtually invisible in conversation, video calls, and photographs",
      "100% removable for eating, drinking, brushing, and flossing normally",
      "Smooth edges with zero metal brackets or poking orthodontic wires",
      "Improves gum health and prevents premature wear from a misaligned bite",
    ],
    considerations: [
      "Clear aligners only work while they are in your mouth—consistent wear of 20 to 22 hours per day is essential to stay on track.",
      "Severe skeletal jaw discrepancies may require referral to a board-certified orthodontic specialist.",
    ],
    recoveryAndAftercare: [
      "Expect mild, dull pressure for the first 24 to 48 hours each time you switch to a new aligner tray—a sign that the tray is gently moving your teeth.",
      "Nighttime retainer wear after completion is essential for all orthodontic patients to prevent teeth from shifting back.",
    ],
    costAndInsuranceNote:
      "Many PPO dental insurance plans include an adult or teen orthodontic benefit ($1,000 to $2,500 lifetime allowance) that applies directly toward clear aligners. HSA/FSA funds and monthly payment plans are also accepted.",
    faqs: [
      {
        question: "How long does clear aligner treatment take?",
        answer:
          "Minor orthodontic relapse cases often finish in 4 to 6 months, while comprehensive alignment typically takes 9 to 15 months depending on case complexity and daily wear compliance.",
      },
    ],
    relatedServiceSlugs: [
      "teeth-whitening",
      "cosmetic-bonding",
      "smile-makeovers",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  {
    slug: "pediatric-dentistry",
    title: "Gentle Pediatric & Family Dentistry",
    shortTitle: "Pediatric Dentistry",
    category: "additional-specialty",
    categoryLabel: "Orthodontics & Specialty Care",
    isFeaturedOnHome: false,
    isOffered: true,
    iconName: "Baby",
    metaTitle: "Children's & Family Dentist in [City, State] | Gentle Pediatric Dental Care",
    metaDescription:
      "Build positive, lifelong dental habits for your child with gentle family and pediatric dentistry in [City, State]. Kid-friendly cleanings, sealants, and exams.",
    primaryKeyword: "Pediatric Dentist in [City]",
    secondaryKeywords: [
      "Children's dentist [City]",
      "Kids dental checkup [City]",
      "Dental sealants for kids [City]",
    ],
    heroTagline:
      "Warm, patience-first dental care that helps children grow up loving their visits to the dentist.",
    patientFriendlyIntro: [
      "A child's early experiences in the dental chair shape how they view healthcare for the rest of their adult life. At [Dental Clinic Name], we welcome children and families in [City, State] with a calm, encouraging 'Tell-Show-Do' approach—never rushing a nervous child and celebrating every milestone.",
      "From gentle cleanings and cavity-preventing molar sealants to monitoring jaw growth and airway development, having one trusted family dental home makes scheduling effortless for busy parents.",
    ],
    whoMayBenefit: [
      "Children ages 3 and up ready for gentle routine checkups alongside their parents",
      "School-age kids and teens needing protective dental sealants on newly erupted permanent molars",
      "Young athletes needing custom-fitted sports mouthguards",
    ],
    symptomsOrReasons: [
      "Routine six-month preventive checkup and school dental health forms",
      "Newly erupted 6-year and 12-year permanent molars with deep chewing grooves",
      "Thumb-sucking habits, mouth breathing, or early crowding concerns",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "Tell-Show-Do Introduction",
        description:
          "We introduce every instrument in playful, kid-friendly language—letting little ones touch the 'tooth counter' and 'water whistle' first.",
      },
      {
        stepNumber: 2,
        title: "Gentle Polish & Cavity Prevention",
        description:
          "We gently polish away plaque, apply protective fluoride or hydroxyapatite varnish, and coach kids on fun brushing techniques.",
      },
      {
        stepNumber: 3,
        title: "Growth, Airway & Bite Monitoring",
        description:
          "We check erupting permanent teeth and screen early for orthodontic or palatal expansion needs.",
      },
    ],
    benefits: [
      "Convenient family block scheduling so parents and children can be seen together",
      "Protective BPA-free dental sealants reduce molar cavity risk by up to 80%",
      "Fosters confidence and eliminates fear of the dentist from an early age",
    ],
    considerations: [
      "For toddlers under age 3 with extensive early childhood decay or children requiring hospital-based general anesthesia, we coordinate closely with a trusted board-certified pediatric dental specialist.",
    ],
    recoveryAndAftercare: [
      "Dental sealants cure instantaneously with a blue LED light, allowing children to eat lunch or snacks right after their appointment.",
    ],
    costAndInsuranceNote:
      "Most PPO dental insurance plans cover children's semi-annual exams, cleanings, fluoride treatments, and molar sealants at 100% with zero deductible.",
    faqs: [
      {
        question: "What are dental sealants and when should my child get them?",
        answer:
          "Permanent first molars erupt around age 6, and second molars around age 12. Their chewing surfaces have microscopic fissures narrower than a single toothbrush bristle. A BPA-free dental sealant flows into those grooves and seals out food and bacteria in just minutes with zero drilling.",
      },
    ],
    relatedServiceSlugs: [
      "dental-exams-and-cleanings",
      "dental-fillings",
      "invisalign-clear-aligners",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  {
    slug: "night-guards",
    title: "Custom Occlusal Night Guards & Bruxism Protection",
    shortTitle: "Custom Night Guards",
    category: "additional-specialty",
    categoryLabel: "Orthodontics & Specialty Care",
    isFeaturedOnHome: false,
    isOffered: true,
    iconName: "Moon",
    metaTitle: "Custom Dental Night Guards in [City, State] | Teeth Grinding & TMJ Relief",
    metaDescription:
      "Protect your enamel, crowns, and jaw joints from nighttime teeth grinding (bruxism) and clenching with a 3D-scanned custom dental night guard in [City, State].",
    primaryKeyword: "Custom Night Guards in [City]",
    secondaryKeywords: [
      "Teeth grinding guard [City]",
      "Bruxism treatment [City]",
      "TMJ occlusal splint [City]",
    ],
    heroTagline:
      "Precision 3D-scanned occlusal guards that cushion jaw joints and prevent destructive nighttime tooth wear.",
    patientFriendlyIntro: [
      "During daytime chewing, your teeth only touch briefly with roughly 20 to 30 pounds of force. During sleep-related bruxism (clenching and grinding), protective neuromuscular reflexes turn off—generating up to 250+ pounds of force across your enamel, porcelain restorations, and temporomandibular joints (TMJ).",
      "Unlike bulky, chewable over-the-counter boil-and-bite guards from the pharmacy (which often trigger your jaw muscles to chew even harder during sleep), our custom occlusal night guards are digitally designed from a 3D optical scan to balance your bite and allow your jaw muscles to decompress.",
    ],
    whoMayBenefit: [
      "Patients waking up with tight, tired jaw muscles, temple headaches, or sore teeth",
      "Individuals showing flattened tooth cusps, chipped front edges, or gumline notches (abfractions)",
      "Patients investing in porcelain veneers, crowns, or dental implants who want to protect their restorations",
    ],
    symptomsOrReasons: [
      "Morning tension headaches in the temples or soreness in front of the ears",
      "A spouse or partner hearing tooth grinding sounds during the night",
      "Cracked molars, craze lines in enamel, or scalloped indentations along the sides of your tongue",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "TMJ & Occlusal Wear Evaluation",
        description:
          "We examine your jaw muscle tenderness, joint range of motion, and enamel wear facets to choose the ideal guard design (hard-soft dual laminate or flat-plane acrylic).",
      },
      {
        stepNumber: 2,
        title: "60-Second 3D Optical Scan",
        description:
          "We scan your upper and lower arches digitally—no gag-inducing impression putty required.",
      },
      {
        stepNumber: 3,
        title: "Balanced Delivery & Bite Calibration",
        description:
          "We test the guard's retention and calibrate the biting surface so all teeth contact evenly without locking your jaw.",
      },
    ],
    benefits: [
      "Prevents fractured molars, chipped front teeth, and premature enamel thinning",
      "Relieves morning jaw tension and bruxism-related temple headaches",
      "Slim, breathable 3D-milled design stays securely in place all night",
    ],
    considerations: [
      "Bring your night guard to your regular six-month dental cleanings so we can clean it ultrasonically in our lab and check its bite balance.",
    ],
    recoveryAndAftercare: [
      "Rinse your night guard with cool water each morning, brush gently with a dedicated toothbrush and mild castile soap, and store it dry in its ventilated case (away from family dogs, who love chewing on dental appliances!).",
    ],
    costAndInsuranceNote:
      "Many PPO dental insurance plans provide coverage for an occlusal orthotic/night guard (ADA D9944) when documented bruxism wear is present. HSA and FSA cards are always eligible.",
    faqs: [
      {
        question: "Why is a dentist-made night guard better than a $30 store-bought guard?",
        answer:
          "Over-the-counter boil-and-bite guards are thick, rubbery, and unbalanced. Rubber stimulates a chewing reflex in the brain during sleep, often increasing jaw muscle soreness, and an uneven bite surface can gradually shift your teeth.",
      },
    ],
    relatedServiceSlugs: [
      "dental-crowns",
      "porcelain-veneers",
      "dental-exams-and-cleanings",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  {
    slug: "same-day-crowns",
    title: "Digital CAD/CAM Same-Day Ceramic Crowns",
    shortTitle: "Same-Day Crowns",
    category: "additional-specialty",
    categoryLabel: "Orthodontics & Specialty Care",
    isFeaturedOnHome: false,
    isOffered: true,
    iconName: "Clock",
    metaTitle: "Same-Day Dental Crowns in [City, State] | Single-Visit CAD/CAM Crowns",
    metaDescription:
      "Restore a cracked or damaged tooth in a single visit with digital CAD/CAM same-day ceramic crowns in [City, State]. No temporary crown or second numbing visit.",
    primaryKeyword: "Same-Day Dental Crowns in [City]",
    secondaryKeywords: [
      "One visit dental crown [City]",
      "CAD CAM ceramic crown [City]",
      "Digital crown dentist [City]",
    ],
    heroTagline:
      "Precision 3D-designed all-ceramic crowns completed without messy putty or weeks in a temporary crown.",
    patientFriendlyIntro: [
      "For busy professionals and parents in [City, State], taking time off twice for a single dental crown—and worrying about a plastic temporary crown coming loose in between—can be inconvenient. Using digital CAD/CAM optical scanning and computer-controlled ceramic milling, eligible crowns and onlays can be designed, glazed, and permanently bonded in one streamlined visit.",
      "Note: If your clinic utilizes a two-visit master lab workflow exclusively, simply toggle `isOffered: false` on this service in `src/content/servicesCosmeticSpecialty.ts` and it will automatically be removed from navigation, sitemaps, and internal links.",
    ],
    whoMayBenefit: [
      "Patients with a cracked posterior tooth or broken large filling wanting definitive restoration in one visit",
      "Busy professionals, travelers, or parents who prefer to avoid a second appointment and second round of local anesthesia",
      "Patients with a strong gag reflex who dislike traditional physical impression trays",
    ],
    symptomsOrReasons: [
      "Broken tooth cusp or failing large filling on a premolar or molar",
      "Desire to complete restorative care in a single visit without a temporary crown",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "Conservative Prep & 3D Optical Scan",
        description:
          "After gently numbing the tooth, we prepare a smooth foundation and capture a high-definition 3D digital scan.",
      },
      {
        stepNumber: 2,
        title: "Chairside 3D CAD Design & Ceramic Milling",
        description:
          "While you relax with Wi-Fi or refreshments, we digitally sculpt your crown's anatomy and mill it from a solid block of high-strength medical ceramic.",
      },
      {
        stepNumber: 3,
        title: "Custom Characterization, Firing & Bonding",
        description:
          "The ceramic restoration is custom-stained, glazed in a porcelain furnace, and permanently bonded to your tooth before you leave.",
      },
    ],
    benefits: [
      "One visit, one numbing experience, and zero temporary crowns",
      "High-strength, biocompatible lithium disilicate or zirconia ceramic",
      "100% digital workflow with micron-level marginal precision",
    ],
    considerations: [
      "For highly complex front-tooth aesthetic cases requiring multi-layer hand-stacked feldspathic porcelain or subgingival margins, we may recommend our two-visit master ceramist workflow for optimal cosmetic nuances.",
    ],
    recoveryAndAftercare: [
      "Because your permanent ceramic crown is bonded before you leave, you can chew normally as soon as your local anesthetic wears off.",
    ],
    costAndInsuranceNote:
      "Same-day ceramic crowns carry the exact same ADA insurance code (D2740) and coverage rate as traditional two-visit porcelain crowns—there is no extra technology surcharge.",
    faqs: [
      {
        question: "Are same-day ceramic crowns as strong as lab-made crowns?",
        answer:
          "Yes. Same-day crowns are milled from solid, factory-pressed blocks of lithium disilicate or zirconia ceramic and sintered in a furnace, giving them exceptional flexural strength for posterior chewing teeth.",
      },
    ],
    relatedServiceSlugs: [
      "dental-crowns",
      "dental-fillings",
      "root-canal-treatment",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },

  {
    slug: "sedation-dentistry",
    title: "Comfort & Sedation Dentistry for Dental Anxiety",
    shortTitle: "Sedation Dentistry",
    category: "additional-specialty",
    categoryLabel: "Orthodontics & Specialty Care",
    isFeaturedOnHome: false,
    isOffered: true,
    iconName: "Feather",
    metaTitle: "Sedation Dentistry in [City, State] | Anxiety-Free Dental Care | [Dental Clinic Name]",
    metaDescription:
      "Overcome dental anxiety, sensitive gag reflexes, or fear of the dentist with gentle sedation dentistry in [City, State]. Nitrous oxide and oral conscious sedation options.",
    primaryKeyword: "Sedation Dentistry in [City]",
    secondaryKeywords: [
      "Anxiety free dentist [City]",
      "Laughing gas dentist [City]",
      "Oral conscious sedation [City]",
    ],
    heroTagline:
      "Compassionate, judgment-free relaxation options so dental anxiety never stands between you and your health.",
    patientFriendlyIntro: [
      "If your heart races at the thought of scheduling a dental appointment, you are far from alone—nearly 1 in 3 adults experiences moderate to high dental anxiety, often rooted in a rushed or painful childhood visit. At [Dental Clinic Name], our first form of sedation is genuine empathy: we never lecture, we never rush, and you are always in control with a simple hand signal to pause at any moment.",
      "For patients who want deeper physiological relaxation, we offer safe, tailored sedation options including nitrous oxide (laughing gas) and prescription oral conscious sedation.",
    ],
    whoMayBenefit: [
      "Patients with dental phobia, generalized anxiety, or past traumatic dental experiences",
      "Individuals with a strong gag reflex or difficulty getting completely numb with standard local anesthetic alone",
      "Patients completing longer restorative or cosmetic appointments who want the visit to pass quickly and peacefully",
    ],
    symptomsOrReasons: [
      "Postponing needed dental care for years due to fear or embarrassment",
      "Fear of dental needles, sounds, or sensations",
      "Sensitive gag reflex during X-rays or back-tooth procedures",
      "Jaw fatigue during longer appointments",
    ],
    whatToExpect: [
      {
        stepNumber: 1,
        title: "Confidential Medical & Comfort Consultation",
        description:
          "We review your health history, current medications, and specific triggers in a calm consultation room—not reclined in a dental chair.",
      },
      {
        stepNumber: 2,
        title: "Tailored Relaxation Protocol",
        description:
          "Choose gentle nitrous oxide (which wears off in 5 minutes so you can drive yourself home) or oral conscious sedation (taken prior to your visit with a trusted driver).",
      },
      {
        stepNumber: 3,
        title: "Continuous Physiological Monitoring",
        description:
          "Throughout your visit, we monitor your oxygen saturation, heart rate, and blood pressure while providing cozy blankets and noise-canceling headphones.",
      },
    ],
    benefits: [
      "Transforms fearful or overwhelming appointments into calm, restful experiences",
      "Significantly reduces gag reflex sensitivity and enhances the effectiveness of local numbing",
      "Allows multiple procedures to be completed comfortably in fewer visits",
    ],
    considerations: [
      "Oral conscious sedation requires a responsible adult companion to drive you to and from our office, and you should plan to rest quietly at home for the remainder of the day.",
      "With nitrous oxide (laughing gas), pure oxygen is administered for 5 minutes at the end of your visit, clearing the gas completely so you can drive yourself back to work or home.",
    ],
    recoveryAndAftercare: [
      "Following oral sedation, hydrate well, enjoy soft foods once local numbness fades, and avoid driving or signing legal documents until the next morning.",
    ],
    costAndInsuranceNote:
      "Nitrous oxide and oral conscious sedation are available at transparent per-visit fees; some PPO plans cover sedation when paired with surgical extractions.",
    faqs: [
      {
        question: "Will I be completely asleep during oral conscious sedation?",
        answer:
          "With oral conscious sedation, you remain breathing on your own and able to respond to gentle verbal cues, yet you feel deeply drowsy and relaxed—many patients doze lightly and remember very little about the appointment afterward.",
      },
    ],
    relatedServiceSlugs: [
      "emergency-dentistry",
      "tooth-extractions",
      "dental-exams-and-cleanings",
    ],
    clinicalReviewerId: "dr-lead-dentist",
    lastClinicallyReviewed: "2026-10-15",
  },
];

