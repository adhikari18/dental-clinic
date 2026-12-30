// Deploys the combined site and API to Azure from this computer, for when GitHub Actions
// is unavailable. Usage: npm run deploy (add `-- --check` to do everything but upload).
// The deployment token is read from the macOS Keychain, or from SWA_CLI_DEPLOYMENT_TOKEN.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const site = process.env.AZURE_SITE_URL || "https://kind-island-0dd62cb10.6.azurestaticapps.net";
const templates = ["editorial", "bright", "clinical", "serene", "bold"];
const keychainItem = "dental-showcase-deploy";
const checkOnly = process.argv.includes("--check");

const stop = (message) => {
  console.error(`\n${message}`);
  process.exit(1);
};
const read = (command, args) => {
  const result = spawnSync(command, args, { cwd: root, encoding: "utf8" });
  return result.status === 0 ? result.stdout.trim() : undefined;
};
const run = (label, command, args, env = {}) => {
  console.log(`\n== ${label}`);
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });
  if (result.status !== 0) stop(`${label} failed. Nothing more was done.`);
};

// The live site should match main, or the next GitHub deployment would undo this one.
if (read("git", ["fetch", "--quiet", "origin", "main"]) === undefined) stop("Could not reach GitHub to compare with main.");
const problems = [
  read("git", ["status", "--porcelain"]) !== "" && "there are uncommitted changes",
  read("git", ["rev-parse", "HEAD"]) !== read("git", ["rev-parse", "origin/main"]) && "this commit is not the latest one on GitHub's main branch",
].filter(Boolean);
if (problems.length) {
  if (!checkOnly) stop(`Not deploying: ${problems.join(", and ")}. Commit, pull and push first.`);
  console.log(`Note: a real deployment would stop here, because ${problems.join(", and ")}.`);
}

const token = process.env.SWA_CLI_DEPLOYMENT_TOKEN || read("security", ["find-generic-password", "-s", keychainItem, "-w"]);
if (!token) {
  const help = `No deployment token found. Save it once with this command, then paste the token when asked:\n  security add-generic-password -U -a "$USER" -s ${keychainItem} -w`;
  if (!checkOnly) stop(help);
  console.log(`Note: ${help}`);
}

for (const name of templates) {
  if (!existsSync(join(root, "templates", name, "node_modules"))) stop("Run `npm run setup` first.");
}
run("Installing the API's packages", "npm", ["ci", "--prefix", "api", "--omit=dev", "--no-audit", "--no-fund"]);
run("Tests", "npm", ["test"]);
run("Build", "npm", ["run", "build:azure"], { AZURE_SITE_URL: site, PATIENT_TOOLS_PREVIEW: "false" });

if (checkOnly) {
  // Never use the Azure tool's own --dry-run: it sends Azure a "close" request with the token.
  console.log("\nCheck finished. Nothing was sent to Azure.");
  process.exit(0);
}

const prompt = createInterface({ input: process.stdin, output: process.stdout });
const answer = await prompt.question(`\nPublish ${read("git", ["log", "-1", "--format=%h %s"])} to ${site}? Type yes: `);
prompt.close();
if (answer.trim().toLowerCase() !== "yes") stop("Cancelled. The live site was not changed.");

run("Upload", "npx", [
  "--yes", "@azure/static-web-apps-cli@2.1.0", "deploy", "dist",
  "--api-location", "api", "--api-language", "node", "--api-version", "22", "--env", "production",
], { SWA_CLI_DEPLOYMENT_TOKEN: token });

// Every build has its own ID, so finding this one online proves the new site is being served.
console.log("\n== Checking the live site");
const pending = new Set(templates.map((name) => {
  const id = readdirSync(join(root, "dist", name, "_next/static")).find((entry) =>
    existsSync(join(root, "dist", name, "_next/static", entry, "_buildManifest.js")));
  return `${site}/${name}/_next/static/${id}/_buildManifest.js`;
}));
for (let attempt = 0; pending.size && attempt < 24; attempt++) {
  if (attempt) await new Promise((done) => setTimeout(done, 5000));
  for (const url of pending) {
    const response = await fetch(url).catch(() => undefined);
    if (response?.ok) pending.delete(url);
  }
}
if (pending.size) stop(`The upload finished, but these new files are not online yet:\n${[...pending].join("\n")}`);
console.log(`Done. All five templates are live at ${site}`);
