import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mcpToolRegistry } from "../src/registry/mcp-tool-registry.js";
import {
  TOOL_MODULES,
  getToolsSummary,
  registerBuiltinTools,
  validateBuiltinToolModules,
} from "../src/tools/index.js";

describe("builtin MCP tool module registry", () => {
  beforeEach(() => {
    mcpToolRegistry.clear();
  });

  afterEach(() => {
    mcpToolRegistry.clear();
  });

  test("has no duplicate categories or tool definition names", () => {
    expect(validateBuiltinToolModules()).toEqual([]);
  });

  test("validator reports duplicate categories and tool names", () => {
    const duplicate = [
      {
        ...TOOL_MODULES[0],
        category: "dupe",
        definitions: [
          {
            ...TOOL_MODULES[0].definitions[0],
            name: "same.tool",
          },
        ],
      },
      {
        ...TOOL_MODULES[1],
        category: "dupe",
        definitions: [
          {
            ...TOOL_MODULES[1].definitions[0],
            name: "same.tool",
          },
        ],
      },
    ];

    expect(validateBuiltinToolModules(duplicate)).toEqual([
      "duplicate tool category: dupe",
      "duplicate tool definition: same.tool in dupe and dupe",
    ]);
  });

  test("validator reports missing tool descriptions", () => {
    const invalid = [
      {
        ...TOOL_MODULES[0],
        category: "invalid-description",
        definitions: [
          {
            ...TOOL_MODULES[0].definitions[0],
            name: "missing.description",
            description: "",
          },
        ],
      },
    ];

    expect(validateBuiltinToolModules(invalid)).toEqual([
      "tool definition is missing description: missing.description in invalid-description",
    ]);
  });

  test("validator reports duplicate tool descriptions", () => {
    const invalid = [
      {
        ...TOOL_MODULES[0],
        category: "overlap-a",
        definitions: [
          {
            ...TOOL_MODULES[0].definitions[0],
            name: "overlap.a",
            description: "Create a route file.",
          },
        ],
      },
      {
        ...TOOL_MODULES[1],
        category: "overlap-b",
        definitions: [
          {
            ...TOOL_MODULES[1].definitions[0],
            name: "overlap.b",
            description: "Create   a route file.",
          },
        ],
      },
    ];

    expect(validateBuiltinToolModules(invalid)).toEqual([
      "duplicate tool description: overlap.b and overlap.a both describe the same action",
    ]);
  });

  test("every module declares at least one tool definition", () => {
    for (const module of TOOL_MODULES) {
      expect(module.definitions.length).toBeGreaterThan(0);
    }
  });

  test("agent-core profile exposes only agent workflow and docs categories", () => {
    registerBuiltinTools(process.cwd(), undefined, undefined, { profile: "agent-core" });

    const summary = getToolsSummary();
    expect(summary.total).toBe(8);
    expect(summary.categories.sort()).toEqual(["agent", "docs"]);
    expect(mcpToolRegistry.names.sort()).toEqual([
      "mandu.agent.apply",
      "mandu.agent.context",
      "mandu.agent.plan",
      "mandu.agent.repair",
      "mandu.agent.sync",
      "mandu.agent.verify",
      "mandu.docs.get",
      "mandu.docs.search",
    ]);
    expect(mcpToolRegistry.get("mandu.agent.context")).toBeTruthy();
    expect(mcpToolRegistry.get("mandu.agent.plan")).toBeTruthy();
    expect(mcpToolRegistry.get("mandu.agent.apply")).toBeTruthy();
    expect(mcpToolRegistry.get("mandu.agent.verify")).toBeTruthy();
    expect(mcpToolRegistry.get("mandu.agent.repair")).toBeTruthy();
    expect(mcpToolRegistry.get("mandu.agent.sync")).toBeTruthy();
    expect(mcpToolRegistry.get("mandu.route.list")).toBeUndefined();
  });

  test("default registration drops previously registered internal tools", () => {
    registerBuiltinTools(process.cwd(), undefined, undefined, { profile: "internal" });
    expect(mcpToolRegistry.getCategories()).toContain("negotiate");
    registerBuiltinTools(process.cwd());
    expect(mcpToolRegistry.getCategories().sort()).toEqual(["agent", "docs"]);
    expect(mcpToolRegistry.size).toBe(8);
  });

  test("provider deployment tools are not registered by the product server", () => {
    expect(TOOL_MODULES.map((module) => module.category)).not.toContain("deploy-plan");
    expect(TOOL_MODULES.map((module) => module.category)).not.toContain("deploy-preview");
  });
});
