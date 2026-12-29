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
3. In the Azure app settings, set `APPOINTMENT_WEBHOOK_URL` to the clinic's
   booking webhook. Without it, the shared API returns an error and the form
   tells the visitor to retry or call.
4. Push to `main` or run **Azure Static Web Apps CI/CD** from GitHub Actions.
   After deployment, open the showcase, follow each card, reload a nested page,
   and verify a test booking reaches the webhook.

To build the deployment artifact locally after installing template dependencies:

```bash
AZURE_SITE_URL=https://your-app.azurestaticapps.net npm run build:azure
```

The build writes `dist/`; [the workflow](.github/workflows/azure-static-web-apps-kind-island-0dd62cb10.yml)
uploads it together with the managed Function in `api/`. The existing
`npm run dev` and `npm run preview` commands still serve the standalone templates.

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

`src/content/clinicConfig.ts` and `src/content/blogPosts.ts` load these files and check every field
while the site builds. A bad edit stops the build with the file and field to fix, for example
`Content error in hours.json.hours[0].opens: expected a 24-hour time such as 07:30.` Treatment pages
(`src/content/services*.ts`) are still TypeScript.

Code that doesn't depend on the design is identical in every template:
`src/content`, `src/lib`, `src/app/api`, `src/app/robots.ts`, `src/app/sitemap.ts`, `public/images`,
`scripts/validate-site.ts`, `next.config.ts`, `.env.example`.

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

## Root scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | `next dev` in every template + showcase server |
| `npm run preview` | Builds any template without a build, then `next start` in each + showcase |
| `npm run build` | Production build of every template |
| `npm run setup` | `npm install` in every template |
| `npm run sync-content -- --from <name>` | Copy shared content/logic from one template to the others and to `api/` |
| `npm test` | Tests for the appointment handler and CMS sign-in (Node's built-in test runner, no install needed) |
| `npm run cms` | Local file server for the CMS at `http://localhost:3000/admin/` (run alongside `npm run dev`) |
