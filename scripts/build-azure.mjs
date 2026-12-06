import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const templates = ["editorial", "bright", "clinical", "serene", "bold"];
const origin = new URL(process.env.AZURE_SITE_URL || "");
if (!["http:", "https:"].includes(origin.protocol) || origin.href !== origin.origin + "/") {
  throw new Error("AZURE_SITE_URL must be the public site origin without a path.");
}

const work = mkdtempSync(join(root, ".azure-build-"));
const output = join(work, "dist");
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
  cpSync(join(root, "templates/editorial/public/images"), join(output, "images"), { recursive: true });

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
    cpSync(join(project, "out"), join(output, name), { recursive: true });
  }

  writeFileSync(join(output, "ports.json"), JSON.stringify(
    Object.fromEntries(templates.map((name) => [name, `/${name}/`])),
  ));
  writeFileSync(join(output, "robots.txt"), [
    "User-agent: *",
    ...templates.map((name) => `Sitemap: ${origin.origin}/${name}/sitemap.xml`),
    "",
  ].join("\n"));
  writeFileSync(join(output, "staticwebapp.config.json"), JSON.stringify({
    routes: templates.flatMap((name) => Object.entries(aliases).flatMap(([from, to]) =>
      ["", "/"].map((suffix) => ({
        route: `/${name}${from}${suffix}`,
        redirect: `/${name}${to}/`,
        statusCode: 301,
      })),
    )),
    globalHeaders: {
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "SAMEORIGIN",
    },
    platform: { apiRuntime: "node:22" },
  }, null, 2));

  const dist = resolve(root, "dist");
  rmSync(dist, { recursive: true, force: true });
  cpSync(output, dist, { recursive: true });
  console.log(`Azure deployment files written to ${dist}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
