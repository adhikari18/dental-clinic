# Dental Clinic Website Templates

Five complete, SEO-friendly dental clinic websites built from the same content. Each template is a
standalone Next.js 15 app in its own folder. Pick one, deploy that folder, and you have the full site.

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
- **Own repo:** copy `templates/<name>` out on its own; nothing references files outside it.

## Editing content

Content and logic that don't depend on the design are identical in every template:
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

## Root scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | `next dev` in every template + showcase server |
| `npm run preview` | Builds any template without a build, then `next start` in each + showcase |
| `npm run build` | Production build of every template |
| `npm run setup` | `npm install` in every template |
| `npm run sync-content -- --from <name>` | Copy shared content/logic from one template to the others and to `api/` |
| `npm test` | Tests for the appointment request handler (Node's built-in test runner, no install needed) |
