import { mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { describe, it, expect, mock } from "bun:test";
import { runManifestGuardWithAutoHeal } from "../../src/commands/check";

describe("runManifestGuardWithAutoHeal", () => {
  it("auto-heals when violations are auto-correctable", async () => {
    const runGuardCheck = mock()
      .mockResolvedValueOnce({
        passed: false,
        violations: [{ ruleId: "spec-hash-mismatch" }],
      })
      .mockResolvedValueOnce({
        passed: true,
        violations: [],
      });

    const result = await runManifestGuardWithAutoHeal({ routes: [] } as unknown as Parameters<typeof runManifestGuardWithAutoHeal>[0], "/tmp", {
      runGuardCheck,
      runAutoCorrect: mock().mockResolvedValue({ fixed: true }),
      isAutoCorrectableViolation: mock().mockReturnValue(true),
    });

    expect(result.passed).toBe(true);
    expect(result.autoHealed).toBe(true);
    expect(result.violations).toBe(0);
    expect(result.nextAction).toBeUndefined();
  });

  it("keeps nextAction when violations remain", async () => {
    const result = await runManifestGuardWithAutoHeal({ routes: [] } as unknown as Parameters<typeof runManifestGuardWithAutoHeal>[0], "/tmp", {
      runGuardCheck: mock().mockResolvedValue({
        passed: false,
        violations: [{ ruleId: "manual-fix" }],
      }),
      runAutoCorrect: mock(),
      isAutoCorrectableViolation: mock().mockReturnValue(false),
    });

    expect(result.passed).toBe(false);
    expect(result.autoHealed).toBe(false);
    expect(result.violations).toBe(1);
    expect(result.nextAction).toBe("mandu guard");
  });
});

it("checks auto-linked slots before the first build without writing a manifest in JSON mode", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "mandu-first-check-"));
  try {
    await Bun.write(path.join(root, "app/api/ping/route.ts"), "export function GET() { return new Response() }");
    await Bun.write(path.join(root, "spec/slots/api-ping.slot.ts"), "export default {};");
    const cli = path.resolve(import.meta.dir, "../../src/main.ts");
    const result = Bun.spawnSync([process.execPath, cli, "check", "--json"], { cwd: root });
    const report = JSON.parse(result.stdout.toString());
    expect(result.exitCode).toBe(1);
    expect(report.ok).toBe(false);
    expect(report.routes.count).toBe(1);
    expect(report.legacy.diagnostics).toContainEqual(expect.objectContaining({
      ruleId: "CONTRACT_MISSING", file: "spec/slots/api-ping.slot.ts",
    }));
    expect(await Bun.file(path.join(root, ".mandu/routes.manifest.json")).exists()).toBe(false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
