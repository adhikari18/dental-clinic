# Bright template — Dental Clinic Website

> Part of a set of five templates (see the repository root README). This folder is a complete,
> standalone Next.js app: deploy **this folder** on its own to get the full website.

## Design

- **Look:** Friendly family design: rounded cards and photo blobs, quick-action tiles, a "care for every age" section (kids / adults / seniors), colorful service cards and a sticky booking sidebar on treatment pages.
- **Fonts:** Nunito + Nunito Sans (self-hosted via `next/font`, no external requests)
- **Colors:** Sky blue `#1E5AA8`, sunshine `#FFC94D`, coral `#FF7A66`, mint `#2BB58F`. Set in `tailwind.config.ts`; token names (`primary`, `secondary`, `surface`, `charcoal`) are shared across all templates.
- **Design files:** `src/components/*`, `src/app/page.tsx`, `src/app/services/**`, `src/app/globals.css`, `tailwind.config.ts`, `src/app/layout.tsx`.
- **Shared content and logic** (identical in every template): `src/content`, `src/lib`, `src/app/api`, `robots.ts`, `sitemap.ts`, `public/images`. Edit them in one template and run `npm run sync-content -- --from bright` from the repository root to copy them to the others.

## Deploying this template

- **Azure Static Web Apps:** set `app_location` to `templates/bright` (or the folder's path in its own repo) and `output_location` to empty; SWA detects Next.js hybrid rendering, which the `/api/appointment` route needs.
- **Vercel / Netlify:** set the project's *Root Directory* to `templates/bright`.
- **Anywhere else:** copy this folder, then `npm ci && npm run build && npm start`.

---

## About the build

A complete, production-ready, WCAG 2.2 AA accessible, and Core Web Vitals–optimized dental practice website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 1. Missing Clinic-Specific Information Audit (Update Before Launch)

To adhere to strict clinical and SEO ethics, **no credentials, reviews, star ratings, or appointment slots have been fabricated**. All clinic-specific placeholders are isolated in the JSON files in **[`clinics/demo/`](../../clinics/demo)** at the repository root. Clinic staff edit most of them in the CMS at `/admin/` (see the root README):

1. **Practice Identity & NAP (`clinic.json`)**:
   - Replace `"[Dental Clinic Name]"`, `"[City]"`, `"[State]"`, `"[Neighborhood]"`, and `"[1200 Wellness Way, Suite 200]"` with the clinic's exact legal name and physical address matching your Google Business Profile.
   - Replace `GeoCoordinates` (`latitude`, `longitude`) with exact practice coordinates.
   - Replace `phoneDisplay`, `phoneHref`, and `email` with live practice numbers.
2. **Dentist Credentials (`dentists` in `clinics/demo/team.json`)**:
   - Replace the sample biography, dental school (`institution`), residency, and ADA/state association membership statuses with verified practitioner records.
3. **Offered vs. Unoffered Dental Services (`src/content/servicesGeneralRestorative.ts` & `src/content/servicesCosmeticSpecialty.ts`)**:
   - Every service includes an `isOffered: boolean` flag. If the clinic does **not** offer a specific treatment (for example, `same-day-crowns`, `pediatric-dentistry`, or `sedation-dentistry`), set `isOffered: false`. It will automatically be excluded from static route generation, navigation menus, internal links, and `sitemap.xml`.
4. **Patient Testimonials & Smile Gallery (`reviews.json`, `smile-gallery.json`)**:
   - Replace the sample testimonial slots and case study cards exclusively with written, HIPAA-consented patient stories and photographs.
5. **Special Offers & Insurance List (`offers.json`, `insurance.json`)**:
   - Verify active PPO insurance plans, In-House Membership pricing, and promotional terms before enabling.

---

## 2. Content Editing Instructions (No UI Code Changes Needed)

All content is decoupled from React components and lives in `src/content/`:

- **Clinic Hours, Insurance & Offers**: Edit them in the CMS at `/admin/`, or in `hours.json`, `insurance.json` and `offers.json` in [`clinics/demo/`](../../clinics/demo). Phone and address are in `clinic.json`.
- **Dentist & Team Profiles**: Edit them in the CMS, or `dentists` and `staff` in `clinics/demo/team.json`.
- **General & Restorative Services**: Edit [`src/content/servicesGeneralRestorative.ts`](src/content/servicesGeneralRestorative.ts).
- **Cosmetic & Specialty Services**: Edit [`src/content/servicesCosmeticSpecialty.ts`](src/content/servicesCosmeticSpecialty.ts).
- **Educational Blog Articles**: Add or edit articles in the CMS, or as JSON files in `clinics/demo/blog/` (the file name is the URL). Every article includes a `reviewerId` and `updatedAt` date for clinical review governance.

After editing any content file, run `npm run validate` to verify that all internal links, metadata, and structured data remain 100% valid.

---

## 3. Environment Configuration & Deployment Instructions

### Local Development
```bash
npm install
npm run dev
```

### Automated Validation & Production Build
```bash
npm run typecheck   # Zero-error TypeScript check
npm run validate    # Automated SEO, link, schema & accessibility validator
npm run build       # Static / ISR production build
```

### Deploying to Vercel (Root Directory: this folder)
1. Copy `.env.example` to `.env.local` (or configure in Vercel Project Settings -> Environment Variables):
   - `NEXT_PUBLIC_SITE_URL`: Your canonical production domain (e.g., `https://www.yourdentalclinic.com`)
   - `NEXT_PUBLIC_GA4_MEASUREMENT_ID`: Google Analytics 4 ID (Optional)
   - `NEXT_PUBLIC_GTM_ID`: Google Tag Manager ID (Optional)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: Google Search Console verification token
   - `NEXT_PUBLIC_EXTERNAL_SCHEDULER_URL`: Live practice management booking link (e.g., NexHealth, LocalMed) if available
   - `APPOINTMENT_EMAIL_CONNECTION_STRING`, `APPOINTMENT_EMAIL_FROM`, `APPOINTMENT_EMAIL_TO`: Email appointment requests to the clinic
   - `HCAPTCHA_SECRET_KEY`: hCaptcha secret for the appointment API; its site key is `HCAPTCHA_SITE_KEY` in `src/lib/appointmentRequest.mjs`
   - `APPOINTMENT_WEBHOOK_URL`: Send appointment requests to a webhook instead
2. Push the repository to GitHub/GitLab and import into Vercel. Next.js 15 App Router routes, `sitemap.xml`, `robots.txt`, and 301 redirects in `next.config.ts` deploy automatically with zero extra configuration.

---

## 4. Local SEO Launch Checklist

- [ ] **NAP Consistency**: Verify that `name`, `address`, and `phoneDisplay` in `clinics/demo/clinic.json` match your Google Business Profile character-for-character.
- [ ] **Service Toggles**: Set `isOffered: false` on any treatment not performed at the clinic.
- [ ] **Google Search Console**: Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and submit `https://yourdomain.com/sitemap.xml`.
- [ ] **Google Business Profile Linking**: Update `urls.googleMapsDirections` and `urls.googleBusinessProfile` in `clinics/demo/clinic.json` with your live Google Maps CID/Place URL.
- [ ] **Rich Results Test**: Validate the deployed homepage, a service page, and a blog post in Google's Rich Results Test (`Dentist`, `LocalBusiness`, `MedicalWebPage`, `Service`, `FAQPage`, `BlogPosting`, `BreadcrumbList`).
- [ ] **301 Redirects**: Add any legacy URLs from the clinic's old website to `redirects()` in `next.config.ts`.

---

## 5. Testing & Validation Checklist

- [x] **TypeScript Strict Mode**: `npm run typecheck` passes with 0 errors.
- [x] **Static Generation**: All 43 public and dynamic routes compile cleanly as static HTML (`○` / `●`) with First Load JS ~102–108 kB.
- [x] **Internal Link Integrity**: All 135+ static internal links and related service/blog cross-links verified by `scripts/validate-site.ts`.
- [x] **WCAG 2.2 AA Accessibility**: Skip-to-content link, keyboard-accessible dropdowns and mobile drawer, native `<details>` FAQ accordions, explicit form `<label htmlFor>` bindings, `aria-invalid`/`role="alert"` validation, `prefers-reduced-motion` support, and high-contrast Deep Teal (`#173B45`) & Charcoal (`#263238`) color pairings.
- [x] **Privacy & HIPAA Marketing Safeguards**: Appointment form restricts inputs to 6 non-PHI scheduling fields; `src/lib/analytics.ts` strips all PII/PHI from conversion events.

