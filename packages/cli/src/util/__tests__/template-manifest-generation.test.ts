import { describe, expect, test } from "bun:test";
import {
  isTemplateArtifactDirectory,
  normalizeEmbeddedText,
  normalizeTemplateFileBytes,
} from "../../../scripts/generate-template-manifest";

describe("template manifest generation", () => {
  test("excludes runtime and install artifacts from published templates", () => {
    for (const name of [".mandu", "coverage", "dist", "node_modules", "test-results"]) {
      expect(isTemplateArtifactDirectory(name)).toBe(true);
    }
  });

  test("keeps source directories, including dotfile configuration", () => {
    for (const name of ["app", "public", "src", ".claude"]) {
      expect(isTemplateArtifactDirectory(name)).toBe(false);
    }
  });

  test("normalizes embedded text across operating systems", () => {
    expect(normalizeEmbeddedText("one\r\ntwo\rthree\n")).toBe("one\ntwo\nthree\n");
  });

  test("normalizes UTF-8 file bytes but preserves binary payloads", () => {
    const text = normalizeTemplateFileBytes(new TextEncoder().encode("one\r\ntwo\n"));
    expect(new TextDecoder().decode(text)).toBe("one\ntwo\n");

    const binary = new Uint8Array([0xff, 0x00, 0x0d, 0x0a]);
    expect(normalizeTemplateFileBytes(binary)).toEqual(binary);
  });
});

test("starters use the stable native TypeScript compiler and relative paths", async () => {
  for (const name of ["default", "auth-starter", "realtime-chat"]) {
    const dir = new URL(`../../../templates/${name}/`, import.meta.url);
    const pkg = await Bun.file(new URL("package.json", dir)).json();
    const config = await Bun.file(new URL("tsconfig.json", dir)).json();
    expect(Bun.semver.satisfies("7.1.2", pkg.devDependencies.typescript)).toBe(true);
    expect(pkg.devDependencies["@typescript/native-preview"]).toBeUndefined();
    expect(config.compilerOptions.baseUrl).toBeUndefined();
    for (const path of Object.values(config.compilerOptions.paths).flat()) {
      expect(path).toMatch(/^\.\//);
    }
  }
});
