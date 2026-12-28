#!/usr/bin/env bun
/** Type-check the selected workspaces with the installed native TypeScript compiler. */

import { $ } from "bun";
import { join } from "path";
import { existsSync } from "fs";

const ROOT = join(import.meta.dir, "..");
const ALL_PACKAGES = ["core", "cli", "mcp", "ate", "edge", "skills", "playground-runner"];

const requestedPackages = process.argv.slice(2);
const packages =
  requestedPackages.length > 0
    ? requestedPackages.filter((p) => {
        if (!ALL_PACKAGES.includes(p)) {
          console.error(`Unknown package: ${p} (available: ${ALL_PACKAGES.join(", ")})`);
          return false;
        }
        return true;
      })
    : ALL_PACKAGES;

if (packages.length === 0) {
  process.exit(1);
}

const startedAt = performance.now();
let hasError = false;

// Bound project-level concurrency on multi-package checks.
const cpuCount = Math.max(1, Math.min(packages.length, 8));


async function typecheckPackage(pkg: string): Promise<{ pkg: string; ok: boolean; stderr?: string; stdout?: string }> {
  const pkgDir = join(ROOT, "packages", pkg);
  const tsconfigPath = join(pkgDir, "tsconfig.json");

  if (!existsSync(tsconfigPath)) {
    console.log(`⏭️  ${pkg} — tsconfig.json not found, skipping`);
    return { pkg, ok: true };
  }

  console.log(`🔍 ${pkg} — type-checking...`);
  try {
    await $`tsc --noEmit --project ${tsconfigPath}`.quiet();
    console.log(`✅ ${pkg} — no errors`);
    return { pkg, ok: true };
  } catch (err: unknown) {
    const shellErr = err as { stdout?: Buffer; stderr?: Buffer };
    const stdout = shellErr.stdout?.toString();
    const stderr = shellErr.stderr?.toString();
    console.error(`❌ ${pkg} — type errors found`);
    return { pkg, ok: false, stdout, stderr };
  }
}

// Bounded concurrency across packages.
const results: Array<{ pkg: string; ok: boolean; stderr?: string; stdout?: string }> = [];
let cursor = 0;
async function worker() {
  while (cursor < packages.length) {
    const idx = cursor++;
    const pkg = packages[idx];
    if (!pkg) continue;
    results.push(await typecheckPackage(pkg));
  }
}
await Promise.all(Array.from({ length: cpuCount }, () => worker()));

// Sort back to input order for deterministic output.
results.sort((a, b) => packages.indexOf(a.pkg) - packages.indexOf(b.pkg));
for (const r of results) {
  if (!r.ok) {
    hasError = true;
    if (r.stdout) console.error(r.stdout);
    if (r.stderr) console.error(r.stderr);
  }
}

const elapsedSec = ((performance.now() - startedAt) / 1000).toFixed(1);

if (hasError) {
  console.error(`\n❌ Type check failed in ${elapsedSec}s (checker: tsc).`);
  process.exit(1);
} else {
  console.log(`\n✅ All packages passed type check in ${elapsedSec}s (checker: tsc).`);
}
