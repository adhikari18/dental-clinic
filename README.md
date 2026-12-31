# Dental Clinic Website Templates

Five complete, SEO-friendly dental clinic websites built from the same content. Each template is a
Next.js 15 app in its own folder. All five read the clinic's content from [`clinics/demo/`](clinics/demo),
which clinic staff can edit in the CMS at `/admin/` (see [Content management](#content-management-cms)).

| Template | Folder | Style | Best for |
| --- | --- | --- | --- |
| **Editorial** (original) | [`templates/editorial`](templates/editorial) | Quiet magazine layout, deep teal + sand | Adults who want calm, unhurried care |
| **Bright** | [`templates/bright`](templates/bright) | Friendly and rounded, sky blue + sunshine yellow | Families, kids, first-time patients |
| **Clinical** | [`templates/clinical`](templates/clinical) | Modern medical, navy + sky blue, info-dense | Seniors, detail-oriented patients |
| **Serene** | [`templates/serene`](templates/serene) | Boutique spa, serif type, teal + brass, arches | Cosmetic and smile-makeover patients |
| **Bold** | [`templates/bold`](templates/bold) | Contemporary bento grids, ink + lime | Younger adults, busy professionals |

Every template includes the same pages: home, about, 20 treatment pages, services index, new patients,
patient forms, insurance and financing, 8 blog articles, FAQ, contact with map, booking form with the
`/api/appointment` route, thank-you, reviews, smile gallery, special offers, privacy, accessibility,
terms, 404 and error pages, plus `sitemap.xml`, `robots.txt`, canonical URLs, Open Graph tags and JSON-LD
(Dentist/LocalBusiness, Service, FAQPage, BlogPosting, BreadcrumbList).

Each template also has four [patient tools](#patient-tools): a dental concern navigator, an interactive
tooth explorer, a treatment comparison and printable, QR-linked aftercare guides. They stay hidden on the
live site until a dentist has approved their content.

## Preview all templates

```bash
npm run dev        # dev servers for all five templates + the showcase page
npm run preview    # production builds + the showcase page (builds on first run; `npm run build` refreshes them)
```

- Showcase landing page: <http://localhost:3000> (uses the next free port if 3000 is busy)
- Templates: Editorial `:3001`, Bright `:3002`, Clinical `:3003`, Serene `:3004`, Bold `:3005`
  (a busy port is swapped for the next free one; the terminal and the showcase links show the actual ports)

The root has no dependencies. Each template installs its own (`npm run setup` installs all five).
The showcase is a static page in [`showcase/`](showcase/index.html). To link it to deployed previews instead
of localhost, fill in the `url` fields in the `TEMPLATES` list at the bottom of that file. It can then be
hosted anywhere as plain static files.

## Deploy all five templates and the showcase to one Azure Static Web App

The showcase is served at `/` and the templates at `/editorial/`, `/bright/`,
`/clinical/`, `/serene/`, and `/bold/`. The combined deployment uses static
Next.js exports and one managed Azure Function at `/api/appointment`.

1. This repository deploys to the GitHub-connected `dental-showcase` Static
   Web App. Keep the Azure-generated workflow filename in place because Azure
   uses it to identify the app during GitHub OIDC authentication.
2. In the GitHub repository's **Settings → Secrets and variables → Actions**,
   keep the app's deployment token in the secret
   `AZURE_STATIC_WEB_APPS_API_TOKEN_KIND_ISLAND_0DD62CB10`. The workflow defaults
   to the Azure hostname. Set the optional `AZURE_SITE_URL` variable to override
   it with your public HTTPS origin, without a path.
3. Agree with the clinic where booking requests go. The [Clinical booking page](templates/clinical/README.md#appointment-delivery)
   sends requests directly to Web3Forms. The following Azure delivery settings and hCaptcha
   verification instructions apply to the other four templates. Their forms ask visitors not to send Protected
   Health Information and collect only name, phone, email, and preferred date and time. A name
   on a dental booking request can still count as health information, so use a destination the
   clinic has approved, with a signed business associate agreement where one is needed.
   See [Email appointment requests](#email-appointment-requests). To use a booking service instead,
   set `APPOINTMENT_WEBHOOK_URL`. Until one of them is set, the form tells visitors to call.
4. Push to `main` or run **Azure Static Web Apps CI/CD** from GitHub Actions.
   After deployment, open the showcase, follow each card, reload a nested page,
   and verify a test booking arrives.

To build the deployment artifact locally after installing template dependencies:

```bash
npm ci --prefix tools/aftercare-cards   # once
AZURE_SITE_URL=https://your-app.azurestaticapps.net npm run build:azure
```

The build writes `dist/`; [the workflow](.github/workflows/azure-static-web-apps-kind-island-0dd62cb10.yml)
uploads it together with the managed Function in `api/`. The existing
`npm run dev` and `npm run preview` commands still serve the standalone templates.

### Email appointment requests

1. In the Azure portal, create an **Email Communication Service**. Open it, choose
   **Provision domains**, and add a free **Azure subdomain**. Its **MailFrom addresses** page shows
   the sender, such as `DoNotReply@xxxxxxxx.azurecomm.net`.
2. Create a **Communication Service**. Under **Email → Domains**, connect that domain. Under
   **Keys**, copy the connection string.
3. In the Static Web App, open **Settings → Environment variables** and add these for Production:

   | Name | Value |
   |---|---|
   | `APPOINTMENT_EMAIL_CONNECTION_STRING` | the connection string (secret, never commit it) |
   | `APPOINTMENT_EMAIL_FROM` | the sender address |
   | `APPOINTMENT_EMAIL_TO` | the clinic's inbox; separate several with commas |

4. Send a test booking and check that it arrives, including in the junk folder.

The email holds only the name, phone, email, and preferred date and time. The free Azure subdomain
sends at most 5 emails a minute and 10 an hour; past that, the form tells visitors to call. Connect the
clinic's own domain before a real launch: the limits are higher and it is less likely to land in junk.

### Block spam bookings with hCaptcha

Editorial, Bright, Serene and Bold use invisible hCaptcha, checked by our server. Clinical does too, with the key and checks of Web3Forms.

1. In the hCaptcha dashboard, add a site and allow the domains the form is served from. Put its **site
   key** in `HCAPTCHA_SITE_KEY` in `templates/editorial/src/lib/appointmentRequest.mjs`, run
   `npm run sync-content`, and deploy. It is public.
2. Then add the account's **secret key** to the Static Web App's environment variables as
   `HCAPTCHA_SECRET_KEY`.

Keep that order. Once the secret is set, the server refuses requests without a valid check. Until then
it doesn't verify them, so bots can skip the check. To turn hCaptcha off, remove the secret first, then
empty the site key. Development uses hCaptcha's test keys.

### Deploy from your computer

Use this when GitHub Actions is stuck. It needs macOS or the `SWA_CLI_DEPLOYMENT_TOKEN` variable.

1. In the Azure portal, open the `dental-showcase` Static Web App and choose **Manage deployment token**.
   Copy the token, then save it to your Keychain once. Paste it when asked; nothing shows as you type.

   ```bash
   security add-generic-password -U -a "$USER" -s dental-showcase-deploy -w
   ```

2. Commit and push to `main`, then run:

   ```bash
   npm run deploy
   ```

It runs the tests, builds the site, asks before publishing, and then checks that the new build is online.
`npm run deploy -- --check` does the same without contacting Azure. Don't use the Azure tool's own
`--dry-run`: it sends a request to close the environment.

## Deploy one template

Each folder under `templates/` has its own `package.json`, lockfile, `.env.example`, `.gitignore` and README.

- **Azure Static Web Apps** (see [`infra/`](infra)): set `app_location` to `templates/<name>`, leave
  `output_location` empty. Next.js runs in hybrid mode so the appointment API route works.
- **Vercel / Netlify:** set the project's Root Directory to `templates/<name>`.
- **Own repo:** copy `templates/<name>` out together with `clinics/demo/`, keeping the template two
  folders below it (the `@clinic` path in `tsconfig.json` and the blog loader expect `../../clinics/demo`).

## Editing content

The clinic's content is JSON in [`clinics/demo/`](clinics/demo), shared by all five templates:

| File | Edited in | Holds |
| --- | --- | --- |
| `clinic.json` | Code (your team) | Name, address, phone, links, trust highlights, technology. Kept in step with the Google Business Profile. |
| `hours.json`, `team.json`, `offers.json`, `reviews.json`, `smile-gallery.json`, `insurance.json`, `faqs.json` | CMS | What clinic staff update |
| `blog/<slug>.json` | CMS | One file per post; the file name is the URL |
| `patient-tools/` | CMS | Everything clinical in the [patient tools](#patient-tools), with its review status |

`src/content/clinicConfig.ts` and `src/content/blogPosts.ts` load these files and check every field
while the site builds. A bad edit stops the build with the file and field to fix, for example
`Content error in hours.json.hours[0].opens: expected a 24-hour time such as 07:30.` Treatment pages
(`src/content/services*.ts`) are still TypeScript.

Code that doesn't depend on the design is identical in every template:
`src/content`, `src/lib`, `src/app/api`, `src/app/patient-tools`, `src/app/aftercare`,
`src/components/patient-tools`, `src/components/AnalyticsScripts.tsx`, `src/app/robots.ts`,
`src/app/sitemap.ts`, `public/images`, `scripts/validate-site.ts`, `next.config.ts`, `.env.example`.
`npm test` fails when a copy differs.

Edit them in one template, then copy them to the rest:

```bash
npm run sync-content -- --from bright
```

The sync also copies `src/lib/appointmentRequest.mjs` to `api/`. That file holds the appointment
validation and webhook delivery, and both the Next.js route and the Azure Function use it.
`npm run build:azure` stops if the `api/` copy differs from the templates' copy.

Design files (components, home and services pages, `globals.css`, `tailwind.config.ts`, `layout.tsx`)
differ per template and are never touched by the sync. Inside each template, `npm run validate` checks
links, metadata and structured data, and `npm run build` produces the production build.

## Content management (CMS)

[Decap CMS](https://decapcms.org) runs at `/admin/` ([`showcase/admin/`](showcase/admin)). It edits the
JSON files in `clinics/demo/` through GitHub, so content keeps its full history in Git.

**How an edit goes live**

1. An editor saves a change. Decap commits it to a new branch and opens a pull request.
2. The workflow builds a preview site for the pull request and reports it as the `deploy/azure-preview`
   status, which shows up as **View preview** in the CMS. Each later save updates the same preview.
3. The editor moves the entry to **Ready** and clicks **Publish**. Decap merges the pull request, the
   workflow deploys the live site, and the preview site is removed.

**One-time setup**

1. Create a GitHub OAuth app (GitHub → Settings → Developer settings → OAuth Apps → New OAuth App):
   - Homepage URL: the site's address, such as `https://kind-island-0dd62cb10.6.azurestaticapps.net`
   - Authorization callback URL: the same address followed by `/api/decap-callback`
2. In the Azure portal, open the Static Web App's environment variables and add
   `GITHUB_OAUTH_CLIENT_ID` and `GITHUB_OAUTH_CLIENT_SECRET` from that OAuth app.
3. Give each editor a GitHub account with write access to this repository.
4. Open `https://<site>/admin/` and choose **Login with GitHub**.

Notes:

- Sign-in works only on the address registered as the callback URL, not on preview sites.
- Signing in grants the `repo` scope for the editor's GitHub account, as Decap requires. Only give
  write access to people you trust with the whole repository.
- Preview sites count toward Azure's staging environment limit (3 on the Free plan, 10 on Standard).
  Publish or delete drafts you no longer need.
- Uploaded images go to `templates/editorial/public/images`, which the Azure build serves for all five
  templates. Run `npm run sync-content` to see them in the other templates locally.
- To upgrade Decap, change the version in `showcase/admin/index.html` and recompute its `integrity`
  hash with the command in the comment there.

**Editing locally**

Run `npm run dev`, then `npm run cms` in a second terminal, and open `http://localhost:3000/admin/`.
Locally, Decap writes straight to the files in `clinics/demo/` (no sign-in, drafts or pull requests),
and the template dev servers show the change on reload. Review with `git diff` and commit as usual.

## Patient tools

| Tool | Address |
| --- | --- |
| Overview | `/patient-tools` |
| Dental Concern Navigator | `/patient-tools/dental-concerns` |
| Interactive Tooth Explorer | `/patient-tools/tooth-explorer` |
| Treatment Comparison | `/patient-tools/compare-treatments`, plus a page per popular comparison such as `/patient-tools/compare-treatments/implants-vs-bridges` |
| Aftercare guides | `/aftercare` and `/aftercare/<treatment>`, the addresses printed on cards |

The home page, navigation, footer, treatment pages, articles, FAQ and booking confirmation link to a tool
as soon as it has published content, and only then.

### Review status

All clinical text lives in `clinics/demo/patient-tools/`. Every entry has a review status:

| Status | Development and pull request previews | Live site |
| --- | --- | --- |
| **Draft**: not checked by a dentist | Shown, looking like any other page | Hidden |
| **Reviewed**: approved by a dentist, held back | Shown | Hidden |
| **Published**: approved by a dentist | Shown | Shown. "Reviewed by" appears only if a name and date are filled in |

The build stops if an entry is marked Reviewed or Published without all required text, or with open items
left. The dentist's name and review date are optional. It also stops if something it depends on isn't
published:

1. **Urgent help** comes first. The navigator and every aftercare guide need it.
2. **Navigator questions**, then **Concerns**.
3. **Treatments to compare**, then **Popular comparisons**.
4. **Tooth explorer** and **Aftercare guides**, in any order.

A guide or comparison that isn't published still has a page at its address. It gives the clinic's phone
number instead of the guide, so a printed card never leads to an error.

Preview pages don't say which content is unapproved, so check the status in the CMS or the review document
before relying on one. `npm run dev` always shows drafts. A production build shows them only with `PATIENT_TOOLS_PREVIEW=true`,
which the workflow sets for pull requests. Never set it for the live site.

New entries start as drafts.

### Publish content

In the CMS, open an entry under **Patient tools**. With the dentist, settle each item in **Open items for
the dentist** and delete it. Set the status to Published. The dentist's name, credentials and review date are
optional; enter them only with the dentist's agreement. The dentist must have approved that exact text; after a later change to it, have it reviewed
again.

**Tools & contact settings** turns tools on and off, and sets the after-hours number and the cards' logo.

### Show the site under another clinic's name

While the clinic name is still a placeholder, add `?clinic=` to any address to show a different name, for
example `/clinical/?clinic=Bright+Smiles+Dental`. It stays for the rest of the browser tab, and the showcase
page passes it on to the templates it opens. Only the name changes: the address, phone and city stay as
configured. Once `clinic.json` holds a real name, the parameter does nothing.

### Review on paper

For a dentist who doesn't use the CMS, `npm run review-pack` writes all the clinical text, drawings and open
items to `print/dentist-review/review.html`. Print it or save it as a PDF. The dentist marks it up and signs
it, then someone enters their changes and their approval in the CMS. Keep the signed copy.

### Add an aftercare guide

1. In the CMS, choose **Patient tools – Aftercare guides → New aftercare guide**. The treatment name becomes
   the address: "Root canal" becomes `/aftercare/root-canal`. Don't rename the file once cards are printed.
2. Add the stages. Day 0 is the day of the procedure, each stage starts the day after the last one ends, and
   only the last stage can have no end.
3. Save it as a draft and open the preview.
4. Optionally, add a drawing for it in `src/components/patient-tools/Illustration.tsx` under the same name.
   Until then it shows a plain tooth.

### Step-by-step drawings in comparisons

A treatment's **How it works, step by step** field in the CMS sets the drawings above the comparison and
their captions. Ten treatments have three or four steps, and aligners and braces have one still drawing.
Whitening has none, because a drawing wouldn't add anything. Nothing moves until the visitor presses Play or
Next, and visitors who ask their device for less motion get still pictures.

The dentist reviews the drawings and captions together with the rest of the treatment. Captions describe the
step, never the result. You can leave steps out or clear the list, but not reorder them.

To add a drawing, name its scenes in `src/lib/patient-tools/procedures.mjs`, draw them in
`src/components/patient-tools/ProcedureDrawing.tsx`, and add them to the `scene` options in
`showcase/admin/config.yml`. Leave out instruments, blood and "after" smiles.

### Print aftercare cards

```bash
npm ci --prefix tools/aftercare-cards   # once
npm run aftercare-cards                 # cards for every published guide
npm run aftercare-cards -- --preview    # samples of every guide, marked "do not print"
```

Open `print/aftercare-cards/index.html`. Each guide has a single card (3.5 × 2 in), sheets of ten for A4
and US Letter, and its QR code as SVG and PNG. The live build puts the same page at
`/admin/aftercare-cards/`. It isn't linked from the public site, but anyone with the address can open it.

Print at 100% ("Actual size") and scan one card before printing the rest. The codes hold only the guide's
address, taken from `urls.siteUrl` in `clinic.json`, and each one is read back before it's saved.

Nothing is created while the clinic's details aren't marked `VERIFIED`, its name or phone number is a
placeholder, the address is local, a preview or an example, or the guide or the urgent help text isn't
published. The command lists what's missing.

### Privacy

- Answers in the navigator and explorer stay in the page's memory. They are never sent, stored or put in
  the address, and a reload clears them.
- Aftercare progress is saved only if the patient turns it on, only in their browser, and can be deleted
  on the same page.
- Google Analytics and Tag Manager don't load on `/patient-tools` or `/aftercare`. When either is
  configured, links between those pages and the rest of the site load the page in full, so a running script
  never carries over. Keep other third-party scripts off these pages too.

### Where the code is

| Path (in each template) | Holds |
| --- | --- |
| `src/components/patient-tools/`, `src/app/patient-tools/`, `src/app/aftercare/` | The tools. Identical in every template. |
| `src/content/patientTools/` | Loads and checks the content, and decides what may be shown |
| `src/lib/patient-tools/` | Rules without a design: review status, recovery days, question order, tooth numbering |
| `src/components/patientToolsTheme.ts`, `src/components/ToolShowcase.tsx`, the `--pt-*` colors in `globals.css` | The template's own look. Never synced. |

## Root scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | `next dev` in every template + showcase server |
| `npm run preview` | Builds any template without a build, then `next start` in each + showcase |
| `npm run build` | Production build of every template |
| `npm run setup` | Installs every template and the aftercare card generator |
| `npm run sync-content -- --from <name>` | Copy shared content/logic from one template to the others and to `api/` |
| `npm run aftercare-cards` | Creates printable aftercare cards (see [Print aftercare cards](#print-aftercare-cards)) |
| `npm test` | Tests for the appointment handler, CMS sign-in, patient tools and aftercare cards (needs `npm run setup` once) |
| `npm run cms` | Local file server for the CMS at `http://localhost:3000/admin/` (run alongside `npm run dev`) |
