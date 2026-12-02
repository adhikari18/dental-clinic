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

The root has no dependencies. Each template installs its own (`npm run setup` installs all five).
The showcase is a static page in [`showcase/`](showcase/index.html). To link it to deployed previews instead
of localhost, fill in the `url` fields in the `TEMPLATES` list at the bottom of that file. It can then be
hosted anywhere as plain static files.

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
| `npm run sync-content -- --from <name>` | Copy shared content/logic from one template to the others |
