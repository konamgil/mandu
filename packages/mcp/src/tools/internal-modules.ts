import type { ToolModule } from "./registration.js";
// 도구 모듈 import (등록용)
import { specTools, specToolDefinitions } from "./spec.js";
import { generateTools, generateToolDefinitions } from "./generate.js";
import { transactionTools, transactionToolDefinitions } from "./transaction.js";
import { historyTools, historyToolDefinitions } from "./history.js";
import { guardTools, guardToolDefinitions } from "./guard.js";
import { decisionTools, decisionToolDefinitions } from "./decisions.js";
import { negotiateTools, negotiateToolDefinitions } from "./negotiate.js";
import { slotValidationTools, slotValidationToolDefinitions } from "./slot-validation.js";
import { slotTools, slotToolDefinitions } from "./slot.js";
import { hydrationTools, hydrationToolDefinitions } from "./hydration.js";
import { contractTools, contractToolDefinitions } from "./contract.js";
import { brainTools, brainToolDefinitions } from "./brain.js";
import { runtimeTools, runtimeToolDefinitions } from "./runtime.js";
import { seoTools, seoToolDefinitions } from "./seo.js";
import { projectTools, projectToolDefinitions } from "./project.js";
import { resourceTools, resourceToolDefinitions } from "./resource.js";
import { componentTools, componentToolDefinitions } from "./component.js";
import { kitchenTools, kitchenToolDefinitions } from "./kitchen.js";
import { compositeTools, compositeToolDefinitions } from "./composite.js";
import { runTestsTools, runTestsToolDefinitions } from "./run-tests.js";
import { designTools, designToolDefinitions } from "./design.js";
import { aiBriefTools, aiBriefToolDefinitions } from "./ai-brief.js";
import { lintTools, lintToolDefinitions } from "./lint.js";
// Phase 18.ι — AI refactor MCP tools
import {
  rewriteGeneratedBarrelTools,
  rewriteGeneratedBarrelToolDefinitions,
} from "./rewrite-generated-barrel.js";
import {
  migrateRouteConventionsTools,
  migrateRouteConventionsToolDefinitions,
} from "./migrate-route-conventions.js";
import {
  extractContractTools,
  extractContractToolDefinitions,
} from "./extract-contract.js";

/**
 * 빌트인 도구 모듈 목록
 */
export const INTERNAL_MODULES: ToolModule[] = [
  { category: "spec", definitions: specToolDefinitions, handlers: specTools },
  { category: "generate", definitions: generateToolDefinitions, handlers: generateTools },
  { category: "transaction", definitions: transactionToolDefinitions, handlers: transactionTools },
  { category: "history", definitions: historyToolDefinitions, handlers: historyTools },
  { category: "guard", definitions: guardToolDefinitions, handlers: guardTools },
  { category: "decisions", definitions: decisionToolDefinitions, handlers: decisionTools },
  { category: "negotiate", definitions: negotiateToolDefinitions, handlers: negotiateTools },
  { category: "slot-validation", definitions: slotValidationToolDefinitions, handlers: slotValidationTools },
  { category: "slot", definitions: slotToolDefinitions, handlers: slotTools },
  { category: "hydration", definitions: hydrationToolDefinitions, handlers: hydrationTools },
  { category: "contract", definitions: contractToolDefinitions, handlers: contractTools },
  { category: "brain", definitions: brainToolDefinitions, handlers: brainTools, requiresServer: true },
  { category: "runtime", definitions: runtimeToolDefinitions, handlers: runtimeTools },
  { category: "seo", definitions: seoToolDefinitions, handlers: seoTools },
  { category: "project", definitions: projectToolDefinitions, handlers: projectTools, requiresServer: true },
  { category: "resource", definitions: resourceToolDefinitions, handlers: resourceTools },
  { category: "component", definitions: componentToolDefinitions, handlers: componentTools },
  { category: "kitchen", definitions: kitchenToolDefinitions, handlers: kitchenTools },
  { category: "composite", definitions: compositeToolDefinitions, handlers: compositeTools },
  // Phase 14.3 — AI/agent loop-closure suite
  { category: "run-tests", definitions: runTestsToolDefinitions, handlers: runTestsTools },
  // #245 M4 — Design system discovery (DESIGN.md / Guard / component inventory)
  { category: "design", definitions: designToolDefinitions, handlers: designTools },
  { category: "ai-brief", definitions: aiBriefToolDefinitions, handlers: aiBriefTools },
  { category: "lint", definitions: lintToolDefinitions, handlers: lintTools },
  // Phase 18.ι — AI refactor tools (destructive writes; dry-run by default)
  {
    category: "refactor-barrel",
    definitions: rewriteGeneratedBarrelToolDefinitions,
    handlers: rewriteGeneratedBarrelTools,
  },
  {
    category: "refactor-routes",
    definitions: migrateRouteConventionsToolDefinitions,
    handlers: migrateRouteConventionsTools,
  },
  {
    category: "refactor-contract",
    definitions: extractContractToolDefinitions,
    handlers: extractContractTools,
  },
];
