/**
 * MCP Tools Index
 *
 * 도구 정의 및 레지스트리 등록
 */

import type { INTERNAL_MODULES as InternalModules } from "./internal-modules.js";
import type { Tool } from "@modelcontextprotocol/sdk/types.js";
import type { Server } from "@modelcontextprotocol/sdk/server/index.js";
import type { ActivityMonitor } from "../activity-monitor.js";
import { mcpToolRegistry } from "../registry/mcp-tool-registry.js";
import { moduleToPlugins } from "../adapters/tool-adapter.js";
import { type McpProfile, getProfileCategories } from "../profiles.js";

import { agentTools, agentToolDefinitions } from "./agent.js";
import { docsTools, docsToolDefinitions } from "./docs.js";

/**
 * 도구 모듈 정보
 */
export interface ToolModule {
  category: string;
  definitions: Tool[];
  handlers: (
    projectRoot: string,
    server?: Server,
    monitor?: ActivityMonitor
  ) => Record<string, (args: Record<string, unknown>) => Promise<unknown>>;
  /**
   * Hard requirement: skip registration entirely when `server` is
   * absent. Used for tools that cannot function without MCP transport
   * access (e.g. brain, project).
   */
  requiresServer?: boolean;
  /**
   * Soft requirement: forward the `Server` instance when one is
   * available, but register the tool either way. Used for tools that
   * gracefully degrade (e.g. notifications/progress silently no-ops
   * when the transport isn't attached).
   */
  acceptsServer?: boolean;
}

const registeredBuiltins = new Set<string>();
const PRODUCT_MODULES: ToolModule[] = [
  { category: "agent", definitions: agentToolDefinitions, handlers: agentTools },
  { category: "docs", definitions: docsToolDefinitions, handlers: docsTools },
];

// Registration is synchronous. Only the explicit internal profile needs
// the compatibility handlers and their dependencies.
export function builtinModules(profile: McpProfile): ToolModule[] {
  const allowed = getProfileCategories(profile);
  if (allowed) return PRODUCT_MODULES.filter(({ category }) => allowed.includes(category));
  const { INTERNAL_MODULES } = require("./internal-modules") as { INTERNAL_MODULES: typeof InternalModules };
  return [...PRODUCT_MODULES, ...INTERNAL_MODULES];
}

export function validateBuiltinToolModules(
  modules: readonly ToolModule[] = builtinModules("internal")
): string[] {
  const issues: string[] = [];
  const categories = new Set<string>();
  const toolNames = new Map<string, string>();
  const descriptions = new Map<string, string>();

  for (const module of modules) {
    if (categories.has(module.category)) {
      issues.push(`duplicate tool category: ${module.category}`);
    }
    categories.add(module.category);

    if (module.definitions.length === 0) {
      issues.push(`tool category has no definitions: ${module.category}`);
    }

    for (const definition of module.definitions) {
      if (!definition.description?.trim()) {
        issues.push(`tool definition is missing description: ${definition.name} in ${module.category}`);
      }
      const normalizedDescription = definition.description?.trim().replace(/\s+/g, " ").toLowerCase();
      if (normalizedDescription) {
        const previousTool = descriptions.get(normalizedDescription);
        if (previousTool) {
          issues.push(
            `duplicate tool description: ${definition.name} and ${previousTool} both describe the same action`
          );
        }
        descriptions.set(normalizedDescription, definition.name);
      }
      const previousCategory = toolNames.get(definition.name);
      if (previousCategory) {
        issues.push(
          `duplicate tool definition: ${definition.name} in ${previousCategory} and ${module.category}`
        );
      }
      toolNames.set(definition.name, module.category);
    }
  }

  return issues;
}

/**
 * 빌트인 도구들을 레지스트리에 등록
 *
 * @param projectRoot - 프로젝트 루트 경로
 * @param server - MCP Server 인스턴스 (선택, brain/project 도구에 필요)
 * @param monitor - ActivityMonitor 인스턴스 (선택)
 *
 * @example
 * ```ts
 * // 기본 등록
 * registerBuiltinTools("/path/to/project");
 *
 * // 서버와 함께 등록 (brain, project 도구 포함)
 * registerBuiltinTools("/path/to/project", server, monitor);
 * ```
 */
export function registerBuiltinTools(
  projectRoot: string,
  server?: Server,
  monitor?: ActivityMonitor,
  options?: { profile?: McpProfile }
): void {
  const modules = builtinModules(options?.profile ?? "agent-core");
  const definitionIssues = validateBuiltinToolModules(modules);
  if (definitionIssues.length > 0) {
    throw new Error(`Invalid MCP tool module registry:\n${definitionIssues.join("\n")}`);
  }

  // A process can reinitialize the registry under a narrower profile.
  for (const name of registeredBuiltins) mcpToolRegistry.unregister(name);
  registeredBuiltins.clear();
  for (const module of modules) {
    // Server가 필요한 모듈은 Server가 있을 때만 등록
    if (module.requiresServer && !server) {
      continue;
    }

    try {
      let handlers: Record<string, (args: Record<string, unknown>) => Promise<unknown>>;
      if (module.requiresServer) {
        handlers = module.handlers(projectRoot, server, monitor);
      } else if (module.acceptsServer) {
        // Forward the Server when available; fall back to just projectRoot.
        handlers = server
          ? module.handlers(projectRoot, server)
          : module.handlers(projectRoot);
      } else {
        handlers = module.handlers(projectRoot);
      }

      const plugins = moduleToPlugins(module.definitions, handlers);
      mcpToolRegistry.registerAll(plugins, module.category);
      for (const plugin of plugins) registeredBuiltins.add(plugin.name);
    } catch (err) {
      console.error(`[MCP] Failed to register ${module.category} tools:`, err);
    }
  }
}

/**
 * 카테고리별 도구 수 반환
 */
export function getToolCounts(): Record<string, number> {
  const counts: Record<string, number> = {};

  for (const category of mcpToolRegistry.getCategories()) {
    counts[category] = mcpToolRegistry.getByCategory(category).length;
  }

  return counts;
}

/**
 * 등록된 도구 요약 정보
 */
export function getToolsSummary(): {
  total: number;
  enabled: number;
  categories: string[];
  byCategory: Record<string, number>;
} {
  return {
    total: mcpToolRegistry.size,
    enabled: mcpToolRegistry.enabledCount,
    categories: mcpToolRegistry.getCategories(),
    byCategory: getToolCounts(),
  };
}
