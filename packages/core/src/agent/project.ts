import { buildReport, runExtendedDiagnose } from "../diagnose";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/** Distinguish framework maintenance commands from commands installed in an app. */
export function projectChecks(root: string) {
  let scripts: Record<string, unknown> = {};
  try {
    scripts = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")).scripts ?? {};
  } catch {
    // A project can be inspected before package.json exists.
  }
  const framework = ["core", "cli", "mcp"].every((name) =>
    existsSync(path.join(root, "packages", name, "package.json"))
  ) && typeof scripts["check:product-release"] === "string";
  return {
    framework,
    workspaceOnly: framework && !existsSync(path.join(root, "app")) &&
      !existsSync(path.join(root, ".mandu", "manifest.json")) &&
      !existsSync(path.join(root, ".mandu", "routes.manifest.json")),
    typecheck: typeof scripts.typecheck === "string" ? "bun run typecheck" : "mandu check",
  };
}

export async function diagnoseProject(root: string, project = projectChecks(root)) {
  const report = await runExtendedDiagnose(root);
  // Only a framework checkout without an app or build has no bundle to inspect.
  return project.workspaceOnly
    ? buildReport(report.checks.filter((item) => item.rule !== "manifest_freshness"))
    : report;
}
