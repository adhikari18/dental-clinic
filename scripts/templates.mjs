#!/usr/bin/env node
/**
 * Helper for working with all templates at once. No dependencies.
 *
 *   node scripts/templates.mjs dev                 # next dev for every template + showcase on :3000
 *
 * Preferred ports are 3000 (showcase) and 3001-3005 (templates). Any that are busy
 * are swapped for the next free port, and the showcase reads the final ports from /ports.json.
 *   node scripts/templates.mjs preview             # build (if needed) + next start for every template + showcase
 *   node scripts/templates.mjs build               # production build of every template
 *   node scripts/templates.mjs setup               # npm install in every template
 *   node scripts/templates.mjs sync --from <name>  # copy shared content/logic from one template to the others
 *
 * Each template in templates/<name> stays a fully standalone Next.js app.
 */
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { createServer as createNetServer } from "node:net";
import { cpSync, existsSync, readFileSync, rmSync, statSync } from "node:fs";
import { basename, extname, join, normalize, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const TEMPLATES = [
  { name: "editorial", port: 3001 },
  { name: "bright", port: 3002 },
  { name: "clinical", port: 3003 },
  { name: "serene", port: 3004 },
  { name: "bold", port: 3005 },
];
const SHOWCASE_PORT = Number(process.env.SHOWCASE_PORT) || 3000;

/**
 * Design-agnostic files that are identical in every template. Everything
 * else (components, pages, styles, Tailwind config) is template-specific.
 * The patient tools take their look from each template's own
 * src/components/patientToolsTheme.ts, ToolShowcase.tsx and globals.css.
 */
export const SHARED_PATHS = [
  "src/content",
  "src/lib",
  "src/app/api",
  "src/app/patient-tools",
  "src/app/aftercare",
  "src/components/patient-tools",
  "src/components/AnalyticsScripts.tsx",
  "src/app/robots.ts",
  "src/app/sitemap.ts",
  "public/images",
  "scripts/validate-site.ts",
  "next.config.ts",
  ".env.example",
];

const API_SHARED_FILE = "src/lib/appointmentRequest.mjs";

const dir = (t) => join(root, "templates", t.name);
const colors = [36, 33, 34, 35, 32, 31];
const prefix = (t, i) => `\x1b[${colors[i % colors.length]}m[${t.name.padEnd(9)}]\x1b[0m `;

function run(cmd, args, cwd, label) {
  return new Promise((res, rej) => {
    const child = spawn(cmd, args, { cwd, stdio: ["ignore", "pipe", "pipe"], shell: process.platform === "win32" });
    const pipe = (stream, out) =>
      stream.on("data", (d) => String(d).split("\n").filter(Boolean).forEach((l) => out.write(label + l + "\n")));
    pipe(child.stdout, process.stdout);
    pipe(child.stderr, process.stderr);
    child.on("exit", (code) => (code === 0 ? res() : rej(new Error(`${cmd} ${args.join(" ")} failed in ${cwd}`))));
  });
}

async function ensureInstalled(t, i) {
  if (!existsSync(join(dir(t), "node_modules"))) {
    await run("npm", ["install"], dir(t), prefix(t, i));
  }
}

/** Resolves to `port` if nothing is listening on it, otherwise the next free port not in `skip`. */
function freePort(port, skip) {
  return new Promise((res) => {
    if (skip.has(port)) return res(freePort(port + 1, skip));
    const probe = createNetServer();
    probe.once("error", () => res(freePort(port + 1, skip)));
    probe.once("listening", () => probe.close(() => res(port)));
    probe.listen(port);
  });
}

/** Assigns each template (and the showcase) a free port. Free preferred ports are kept; only busy ones move. */
async function assignPorts() {
  const preferred = new Set([SHOWCASE_PORT, ...TEMPLATES.map((t) => t.port)]);
  const busy = [];
  for (const t of TEMPLATES) if ((await freePort(t.port, new Set())) !== t.port) busy.push(t);
  const used = new Set([...preferred]);
  for (const t of busy) {
    const from = t.port;
    t.port = await freePort(from, used);
    used.add(t.port);
    console.log(`  Port ${from} is busy; ${t.name} will use ${t.port}.`);
  }
  const showcasePort = (await freePort(SHOWCASE_PORT, new Set())) === SHOWCASE_PORT ? SHOWCASE_PORT : await freePort(SHOWCASE_PORT, used);
  if (showcasePort !== SHOWCASE_PORT) console.log(`  Port ${SHOWCASE_PORT} is busy; the showcase will use ${showcasePort}.`);
  return showcasePort;
}

function serveShowcase(port) {
  const base = join(root, "showcase");
  const types = { ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".css": "text/css", ".js": "text/javascript", ".yml": "text/yaml; charset=utf-8" };
  const ports = JSON.stringify(Object.fromEntries(TEMPLATES.map((t) => [t.name, t.port])));
  const server = createServer((req, res) => {
    const url = decodeURIComponent((req.url || "/").split("?")[0]);
    if (url === "/ports.json") {
      return res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end(ports);
    }
    let file = normalize(join(base, url));
    if (!file.startsWith(base)) return res.writeHead(403).end();
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) return res.writeHead(404).end("Not found");
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  });
  server.on("listening", () => {
    console.log(`\n  Showcase:  http://localhost:${port}\n`);
    TEMPLATES.forEach((t) => console.log(`  ${t.name.padEnd(10)} http://localhost:${t.port}`));
    console.log("");
  });
  server.listen(port);
}

async function startAll(mode) {
  const showcasePort = await assignPorts();
  const children = TEMPLATES.map((t, i) => {
    // Run the template's own next binary directly so signals reach it (npx adds a wrapper process).
    const bin = process.platform === "win32" ? "npx" : join(dir(t), "node_modules", ".bin", "next");
    const args = process.platform === "win32" ? ["next", mode, "-p", String(t.port)] : [mode, "-p", String(t.port)];
    const child = spawn(bin, args, {
      cwd: dir(t),
      stdio: ["ignore", "pipe", "pipe"],
      shell: process.platform === "win32",
    });
    const label = prefix(t, i);
    const pipe = (stream, out) =>
      stream.on("data", (d) => String(d).split("\n").filter(Boolean).forEach((l) => out.write(label + l + "\n")));
    pipe(child.stdout, process.stdout);
    pipe(child.stderr, process.stderr);
    return child;
  });
  const killAll = () => children.forEach((c) => c.kill("SIGTERM"));
  process.on("exit", killAll);
  process.on("SIGINT", () => process.exit(0));
  process.on("SIGTERM", () => process.exit(0));
  process.on("uncaughtException", (err) => {
    console.error(err);
    process.exit(1);
  });
  serveShowcase(showcasePort);
}

function sync(from) {
  const source = TEMPLATES.find((t) => t.name === from);
  if (!source) {
    console.error(`Unknown template "${from}". Use one of: ${TEMPLATES.map((t) => t.name).join(", ")}`);
    process.exit(1);
  }
  for (const t of TEMPLATES.filter((x) => x !== source)) {
    for (const p of SHARED_PATHS) {
      const src = join(dir(source), p);
      const dest = join(dir(t), p);
      if (!existsSync(src)) continue;
      if (statSync(src).isDirectory()) rmSync(dest, { recursive: true, force: true });
      cpSync(src, dest, { recursive: true });
    }
    console.log(`  synced ${source.name} → ${t.name}`);
  }
  // The Azure Function in /api runs the same appointment handler as the templates.
  cpSync(join(dir(source), API_SHARED_FILE), join(root, "api", basename(API_SHARED_FILE)));
  console.log(`  synced ${source.name} → api`);
  console.log(`\nCopied: ${SHARED_PATHS.join(", ")}, ${API_SHARED_FILE} → api/`);
}

const [cmd, ...rest] = process.argv[1] === fileURLToPath(import.meta.url) ? process.argv.slice(2) : ["none"];
try {
  switch (cmd) {
    case "none": // Imported, for example by a test.
      break;
    case "dev":
      await Promise.all(TEMPLATES.map(ensureInstalled));
      await startAll("dev");
      break;
    case "preview":
      for (const [i, t] of TEMPLATES.entries()) {
        await ensureInstalled(t, i);
        if (!existsSync(join(dir(t), ".next", "BUILD_ID"))) await run("npx", ["next", "build"], dir(t), prefix(t, i));
      }
      await startAll("start");
      break;
    case "build":
      for (const [i, t] of TEMPLATES.entries()) {
        await ensureInstalled(t, i);
        await run("npx", ["next", "build"], dir(t), prefix(t, i));
      }
      break;
    case "setup":
      for (const [i, t] of TEMPLATES.entries()) await run("npm", ["install"], dir(t), prefix(t, i));
      break;
    case "sync": {
      const idx = rest.indexOf("--from");
      sync(idx >= 0 ? rest[idx + 1] : "editorial");
      break;
    }
    default:
      console.log("Usage: node scripts/templates.mjs <dev|preview|build|setup|sync --from <name>>");
      process.exit(cmd ? 1 : 0);
  }
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
