import { describe, expect, test } from "bun:test";
import { isRegistrySpec, resolveNpmDistTag } from "./publish";

describe("publishable dependency specs", () => {
  it("accepts exact registry aliases and rejects local and unversioned targets", () => {
    expect(isRegistrySpec("npm:typescript@6.0.3")).toBe(true);
    expect(isRegistrySpec("npm:@scope/pkg@1.0.0")).toBe(true);
    for (const ref of ["file:../lib", "workspace:*", "catalog:", "npm:pkg@latest", "npm:pkg@file:../lib", "npm:pkg@1.0.0/other"]) {
      expect(isRegistrySpec(ref)).toBe(false);
    }
  });
});

describe("resolveNpmDistTag", () => {
  test("uses latest for stable versions", () => {
    expect(resolveNpmDistTag("1.2.3")).toBe("latest");
  });

  test("derives the channel from prerelease versions", () => {
    expect(resolveNpmDistTag("1.2.3-beta.0")).toBe("beta");
    expect(resolveNpmDistTag("1.2.3-rc.2")).toBe("rc");
  });

  test("allows an explicit channel override", () => {
    expect(resolveNpmDistTag("1.2.3-beta.0", "next")).toBe("next");
  });

  test("rejects unsafe dist-tags", () => {
    expect(() => resolveNpmDistTag("1.2.3", "beta latest")).toThrow("Invalid npm dist-tag");
  });
});
