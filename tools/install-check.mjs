#!/usr/bin/env node
// Dry-run install check for DSH-Gushi-Riverbed.
//
// Reads only this package's own manifest and bundle patch. It changes
// nothing: no files written, no profile touched, no network. Run it after
// `dsh plugin --profile web add github:matthias221x-spec/DSH-Gushi-Riverbed`
// (from the installed copy) or from a fresh clone, before opting in.
//
// Usage: node tools/install-check.mjs [--json]
// Exit code 0 = layout looks installable (still disabled until you opt in).
// Exit code 1 = something required is missing; details say what.

import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const asJson = process.argv.includes("--json");

const checks = [];
function check(name, ok, detail) {
  checks.push({ name, ok, detail });
  return ok;
}

function readJson(rel) {
  try {
    return JSON.parse(readFileSync(join(root, rel), "utf8"));
  } catch {
    return null;
  }
}

// 1. Runtime: the package uses node: imports and structuredClone-era APIs.
const nodeMajor = Number(process.versions.node.split(".")[0]);
check("node>=18", nodeMajor >= 18, `node ${process.versions.node}`);

// 2. Manifest present and pointing at real entry files.
const pkg = readJson("package.json");
check("package.json parses", pkg !== null, pkg ? pkg.name : "missing or invalid JSON");
if (pkg) {
  const entry = pkg.exports?.["."];
  check(
    "entry file exists",
    typeof entry === "string" && existsSync(join(root, entry)),
    entry ?? "no exports[\".\"]"
  );
  const peers = Object.keys(pkg.peerDependencies ?? {});
  check(
    "peer dependencies declared",
    peers.length > 0,
    peers.length ? `${peers.length} DSH host packages must be provided by the profile` : "none declared"
  );
  for (const rel of pkg.files ?? []) {
    if (rel.startsWith("!")) continue;
    check(`files entry present: ${rel}`, existsSync(join(root, rel)), rel);
  }
}

// 3. Bundle patch: present, and its enable state reported, never changed.
const patchRel = "packages/v2/bundle.patch.yml";
const patchPath = join(root, patchRel);
let patchState = "missing";
if (existsSync(patchPath)) {
  const text = readFileSync(patchPath, "utf8");
  if (/disabled:\s*true/.test(text)) patchState = "disabled (safe default, not yet opted in)";
  else if (/disabled:\s*false/.test(text)) patchState = "enabled";
  else patchState = "present, no disabled flag found";
}
check("bundle patch present", patchState !== "missing", `${patchRel}: ${patchState}`);

// 4. License file matches the manifest claim.
if (pkg?.license) {
  check(
    "LICENSE file present",
    existsSync(join(root, "LICENSE")),
    `manifest license: ${pkg.license}`
  );
}

const failed = checks.filter((c) => !c.ok);
const report = {
  ok: failed.length === 0,
  patchState,
  checks,
  nextSteps: [
    "Install: dsh plugin --profile web add github:matthias221x-spec/DSH-Gushi-Riverbed",
    "Restart the profile once; nothing activates yet (disabled by design).",
    "Read README.md and docs/install-guide.md, confirm DSH version compatibility.",
    "Opt in: set disabled: false in the installed copy of packages/v2/bundle.patch.yml, restart the profile.",
    "To roll back: set disabled: true again and restart; original records are append-only and stay untouched.",
  ],
};

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const c of checks) console.log(`${c.ok ? "ok  " : "FAIL"} ${c.name} — ${c.detail}`);
  console.log(`\npatch state: ${patchState}`);
  console.log(failed.length === 0 ? "dry-run: installable layout, still disabled until opt-in." : `dry-run: ${failed.length} problem(s) above.`);
  console.log("\nnext steps:");
  for (const s of report.nextSteps) console.log(`  - ${s}`);
}
process.exit(failed.length === 0 ? 0 : 1);
