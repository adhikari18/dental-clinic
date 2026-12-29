import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const templates = ["editorial", "bright", "clinical", "serene", "bold"];
const imageWidths = [320, 480, 640, 768, 896, 1200, 1376];
const origin = new URL(process.env.AZURE_SITE_URL || "");
if (!["http:", "https:"].includes(origin.protocol) || origin.href !== origin.origin + "/") {
  throw new Error("AZURE_SITE_URL must be the public site origin without a path.");
}

// /api deploys straight from the repo, so its copy of the shared appointment handler
// must match the templates' copy (`npm run sync-content` refreshes it).
const handlerFile = "src/lib/appointmentRequest.mjs";
const apiHandler = readFileSync(join(root, "api/appointmentRequest.mjs"), "utf8");
for (const name of templates) {
  if (readFileSync(join(root, "templates", name, handlerFile), "utf8") !== apiHandler) {
    throw new Error(`api/appointmentRequest.mjs differs from templates/${name}/${handlerFile}. Run \`npm run sync-content\`.`);
  }
}

if (!existsSync(join(root, "tools/aftercare-cards/node_modules"))) {
  throw new Error("Run `npm ci --prefix tools/aftercare-cards` first. The build creates the aftercare cards for staff.");
}

// Templates read the clinic's content from ../../clinics/demo (the `@clinic` path in each
// tsconfig.json), so each build copy below sits two folders under the repo root too.
const work = mkdtempSync(join(root, ".azure-build-"));
const output = join(work, "dist");
// Pull request previews show content that a dentist hasn't approved. The live site never does.
const preview = process.env.PATIENT_TOOLS_PREVIEW === "true";
const aliases = {
  "/services/invisalign": "/services/invisalign-clear-aligners",
  "/services/cleanings": "/services/dental-exams-and-cleanings",
  "/appointment": "/book-appointment",
  "/testimonials": "/reviews",
  "/insurance": "/insurance-financing",
};

try {
  cpSync(join(root, "showcase"), output, { recursive: true });
  // Local image URLs are shared by all five templates.
  const editorial = join(root, "templates/editorial");
  const imageSource = join(editorial, "public/images");
  cpSync(imageSource, join(output, "images"), { recursive: true });

  // Azure serves static files, so resize each shared JPEG once before export.
  const sharp = createRequire(join(editorial, "package.json"))("sharp");
  const responsiveImages = join(output, "images/responsive");
  mkdirSync(responsiveImages);
  const imageNames = {};
  for (const filename of readdirSync(imageSource)) {
    if (!/^[a-z0-9-]+\.jpg$/.test(filename)) continue;
    const name = basename(filename, ".jpg");
    imageNames[`/images/${filename}`] = name;
    for (const width of imageWidths) {
      await sharp(join(imageSource, filename))
        .autoOrient()
        .resize({ width })
        .webp({ quality: 72 })
        .toFile(join(responsiveImages, `${name}-${width}.webp`));
    }
  }

  for (const name of templates) {
    const template = join(root, "templates", name);
    const project = join(work, name);
    const next = join(template, "node_modules/next/dist/bin/next");
    mkdirSync(project);
    for (const entry of ["src", "public", "package.json", "package-lock.json",
      "next.config.ts", "postcss.config.js", "tailwind.config.ts", "tsconfig.json"]) {
      cpSync(join(template, entry), join(project, entry), {
        recursive: true,
        filter: (path) => path !== join(template, "src/app/api"),
      });
    }
    // Next and its build plugins resolve from the installed template dependencies.
    symlinkSync(join(template, "node_modules"), join(project, "node_modules"), "junction");
    writeFileSync(join(project, "azure-image-loader.js"), `
const images = ${JSON.stringify(imageNames)};

export default function imageLoader({ src, width }) {
  const name = images[src];
  return typeof name === "string" ? \`/images/responsive/\${name}-\${width}.webp\` : src;
}
`);

    console.log(`Building /${name}/`);
    const result = spawnSync(process.execPath, [next, "build"], {
      cwd: project,
      stdio: "inherit",
      env: {
        ...process.env,
        DENTAL_EXPORT_BASE_PATH: `/${name}`,
        NEXT_PUBLIC_SITE_URL: `${origin.origin}/${name}`,
      },
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Static export failed for ${name}.`);
    const exported = readdirSync(join(project, "out"), { recursive: true }).filter((file) => file.endsWith(".html"));
    const drafts = exported.filter((file) => readFileSync(join(project, "out", file), "utf8").includes("data-draft-content"));
    if (!preview && drafts.length) throw new Error(`Unapproved content in the live site: ${name}/${drafts.join(", ")}`);
    cpSync(join(project, "out"), join(output, name), { recursive: true });
  }

  // Printable cards for the published guides, next to the CMS where staff work.
  const { generateCards } = await import("../tools/aftercare-cards/generate.mjs");
  const cards = await generateCards({ out: join(output, "admin/aftercare-cards"), preview });
  console.log(`Aftercare cards: ${cards.guides.filter((g) => g.files).length} of ${cards.guides.length} guides${preview ? " (samples)" : ""}`);

  writeFileSync(join(output, "ports.json"), JSON.stringify(
    Object.fromEntries(templates.map((name) => [name, `/${name}/`])),
  ));
  writeFileSync(join(output, "robots.txt"), [
    "User-agent: *",
    "Disallow: /admin/",
    ...templates.map((name) => `Sitemap: ${origin.origin}/${name}/sitemap.xml`),
    "",
  ].join("\n"));
  writeFileSync(join(output, "staticwebapp.config.json"), JSON.stringify({
    routes: templates.flatMap((name) => Object.entries(aliases).map(([from, to]) => ({
      route: `/${name}${from}`,
      redirect: `/${name}${to}/`,
      statusCode: 301,
    }))),
    globalHeaders: {
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "SAMEORIGIN",
    },
    // Decap ignores admin/config.yml unless it is served as YAML.
    mimeTypes: { ".yml": "text/yaml" },
    platform: { apiRuntime: "node:22" },
  }, null, 2));

  const dist = resolve(root, "dist");
  rmSync(dist, { recursive: true, force: true });
  cpSync(output, dist, { recursive: true });
  console.log(`Azure deployment files written to ${dist}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
