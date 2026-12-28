// Compatibility barrel for callers that explicitly inspect the complete catalog.
import { builtinModules } from "./registration.js";
export * from "./registration.js";
export const TOOL_MODULES = builtinModules("internal");

// 도구 모듈 export
export { agentTools, agentToolDefinitions } from "./agent.js";
export { specTools, specToolDefinitions } from "./spec.js";
export { generateTools, generateToolDefinitions } from "./generate.js";
export { transactionTools, transactionToolDefinitions } from "./transaction.js";
export { historyTools, historyToolDefinitions } from "./history.js";
export { guardTools, guardToolDefinitions } from "./guard.js";
export { decisionTools, decisionToolDefinitions } from "./decisions.js";
export { negotiateTools, negotiateToolDefinitions } from "./negotiate.js";
export { slotValidationTools, slotValidationToolDefinitions } from "./slot-validation.js";
export { slotTools, slotToolDefinitions } from "./slot.js";
export { hydrationTools, hydrationToolDefinitions } from "./hydration.js";
export { contractTools, contractToolDefinitions } from "./contract.js";
export { brainTools, brainToolDefinitions } from "./brain.js";
export { runtimeTools, runtimeToolDefinitions } from "./runtime.js";
export { seoTools, seoToolDefinitions } from "./seo.js";
export { projectTools, projectToolDefinitions, getDevServerState } from "./project.js";
export { resourceTools, resourceToolDefinitions } from "./resource.js";
export { componentTools, componentToolDefinitions } from "./component.js";
export { kitchenTools, kitchenToolDefinitions } from "./kitchen.js";
export { compositeTools, compositeToolDefinitions } from "./composite.js";
// Phase 14.3 — AI/agent loop-closure tool suite
export { runTestsTools, runTestsToolDefinitions } from "./run-tests.js";
export { designTools, designToolDefinitions } from "./design.js";
export { aiBriefTools, aiBriefToolDefinitions } from "./ai-brief.js";
// #243 — docs search/get for agents grounding answers in real framework docs
export { docsTools, docsToolDefinitions } from "./docs.js";
// #240 guardrail-default — lint run + setup for existing projects
export { lintTools, lintToolDefinitions } from "./lint.js";
// Phase 18.ι — AI refactor MCP tools
export {
  rewriteGeneratedBarrelTools,
  rewriteGeneratedBarrelToolDefinitions,
} from "./rewrite-generated-barrel.js";
export {
  migrateRouteConventionsTools,
  migrateRouteConventionsToolDefinitions,
} from "./migrate-route-conventions.js";
export {
  extractContractTools,
  extractContractToolDefinitions,
} from "./extract-contract.js";
