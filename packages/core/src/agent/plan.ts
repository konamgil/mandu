import { projectChecks } from "./project";
import fs from "fs/promises";
import path from "path";
import { createHash } from "node:crypto";
import type {
  AgentDomain,
  AgentPlan,
  AgentPlanRisk,
  AgentVerificationStep,
  BuildAgentPlanOptions,
} from "./types";

const DOMAIN_KEYWORDS: Array<[AgentDomain, RegExp]> = [
  ["hydration", /\b(hydrat|island|partial|client|counter|interactive|ssr data)\b/i],
  ["contract", /\b(contract|openapi|schema|typed api|rpc)\b/i],
  ["api", /\b(api|endpoint|route handler|server action|post|get|put|delete)\b/i],
  ["slot", /\b(slot|filling|ctx\.|handler chain)\b/i],
  ["guard", /\b(guard|architecture|import boundary|layer|rule)\b/i],
  ["testing", /\b(test|spec|coverage|ate|e2e|playwright)\b/i],
  ["deploy", /\b(deploy|vercel|netlify|fly|render|docker|worker|edge)\b/i],
  ["design", /\b(design|ui|component|style|theme|tailwind|shadcn)\b/i],
  ["docs", /\b(doc|readme|guide|manual|changelog)\b/i],
  ["db", /\b(database|db|migration|seed|sqlite|postgres)\b/i],
  ["route", /\b(page|route|dashboard|screen|layout|fs route)\b/i],
];

function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

function inferDomains(intent: string): AgentDomain[] {
  const domains = DOMAIN_KEYWORDS
    .filter(([, pattern]) => pattern.test(intent))
    .map(([domain]) => domain);

  if (domains.includes("api") && !domains.includes("contract")) {
    domains.push("contract");
  }
  if (domains.includes("hydration") && !domains.includes("route")) {
    domains.push("route");
  }
  if (domains.length === 0) {
    domains.push("unknown");
  }
  return unique(domains);
}

function filesToRead(domains: AgentDomain[]): string[] {
  const out: string[] = ["AGENTS.md", "package.json"];
  if (domains.includes("route")) out.push("app/", ".mandu/routes.manifest.json");
  if (domains.includes("api")) out.push("app/api/", "spec/contracts/");
  if (domains.includes("contract")) out.push("spec/contracts/");
  if (domains.includes("slot")) out.push("spec/slots/");
  if (domains.includes("hydration")) out.push("app/**/*.partial.tsx");
  if (domains.includes("guard")) out.push("mandu.config.ts");
  if (domains.includes("testing")) out.push("tests/");
  if (domains.includes("deploy")) out.push(".mandu/deploy.intent.json");
  if (domains.includes("design")) out.push("DESIGN.md");
  if (domains.includes("db")) out.push("spec/resources/", "spec/migrations/");
  return unique(out);
}

function filesToCreate(intent: string, domains: AgentDomain[]): string[] {
  const lower = intent.toLowerCase();
  const out: string[] = [];
  if (domains.includes("route")) {
    if (lower.includes("dashboard")) out.push("app/dashboard/page.tsx");
    else out.push("app/<route>/page.tsx");
  }
  if (domains.includes("api")) out.push("app/api/<name>/route.ts");
  if (domains.includes("contract")) out.push("spec/contracts/<name>.contract.ts");
  if (domains.includes("slot")) out.push("spec/slots/<name>.slot.ts");
  if (domains.includes("hydration")) out.push("app/<route>/<component>.partial.tsx");
  if (domains.includes("testing")) out.push("tests/<feature>.test.ts");
  if (domains.includes("docs")) out.push("docs/<topic>.md");
  return unique(out);
}

function risks(domains: AgentDomain[]): AgentPlanRisk[] {
  const out: AgentPlanRisk[] = [];
  if (domains.includes("db")) out.push({ level: "high", reason: "Database changes can affect persistent data." });
  if (domains.includes("deploy")) out.push({ level: "high", reason: "Deploy artifacts may affect production behavior." });
  if (domains.includes("guard")) out.push({ level: "medium", reason: "Architecture rule changes can hide future violations." });
  if (domains.includes("hydration")) out.push({ level: "medium", reason: "SSR/client boundaries can regress hydration." });
  if (domains.includes("api") || domains.includes("contract")) {
    out.push({ level: "medium", reason: "API and contract changes must stay synchronized." });
  }
  if (out.length === 0) out.push({ level: "low", reason: "No high-risk domain detected by deterministic planner." });
  return out;
}

function verification(domains: AgentDomain[], root: string): AgentVerificationStep[] {
  const { framework, typecheck } = projectChecks(root);
  const out: AgentVerificationStep[] = [
    {
      id: "agent-verify",
      command: "mandu agent verify --changed --json --write",
      reason: "Canonical post-change verification gate.",
      required: true,
    },
  ];
  if (typecheck === "bun run typecheck") {
    out.push({ id: "typecheck", command: typecheck, reason: "Check project types.", required: true });
  }
  if (!framework) {
    out.push({
      id: "check", command: "mandu check",
      reason: "Validate the app's routes, architecture, slots and contracts.", required: true,
    });
    return out;
  }
  if (domains.includes("hydration") || domains.includes("route")) {
    out.push({
      id: "hydration-route-tests",
      command: "bun test packages/core/src/bundler packages/core/tests/client",
      reason: "Route and hydration changes can affect bundling and client runtime.",
      required: true,
    });
  }
  if (domains.includes("api") || domains.includes("contract") || domains.includes("slot")) {
    out.push({
      id: "contract-tests",
      command: "bun test packages/core/src/contract packages/core/src/slot packages/core/tests/routes",
      reason: "API, contract, and slot changes need framework contract coverage.",
      required: true,
    });
  }
  if (domains.includes("deploy")) {
    out.push({
      id: "artifact-contract",
      command: "mandu deploy:plan --dry-run",
      reason: "Deploy intent should be inspected before writing provider artifacts.",
      required: true,
    });
  }
  return out;
}

export function buildAgentPlan(options: BuildAgentPlanOptions): AgentPlan {
  const intent = options.intent.trim();
  const domains = inferDomains(intent);
  const planHash = createHash("sha256").update(intent).digest("hex").slice(0, 20);
  return {
    schemaVersion: 1,
    framework: "mandu",
    generatedAt: new Date().toISOString(),
    id: `preview-${planHash}`,
    intent,
    baseRevision: null,
    idempotencyKey: null,
    scope: [],
    permissions: [],
    operations: [],
    rollbackPolicy: "automatic",
    domains,
    filesToRead: filesToRead(domains),
    filesToCreate: filesToCreate(intent, domains),
    filesToModify: [],
    mcpTools: [
      "mandu.agent.context", "mandu.agent.plan", "mandu.agent.apply",
      "mandu.agent.verify", "mandu.agent.repair",
    ],
    risks: risks(domains),
    verification: verification(domains, options.rootDir ?? process.cwd()),
    notes: [
      "This deterministic plan is intentionally conservative. It does not execute edits.",
      "Use the agent tools when available or run mandu agent verify after editing.",
    ],
    executable: false,
  };
}

export function agentPlanPath(rootDir: string): string {
  return path.join(rootDir, ".mandu", "agent-plan.json");
}

export async function writeAgentPlan(rootDir: string, plan: AgentPlan): Promise<{ path: string; plan: AgentPlan }> {
  const outPath = agentPlanPath(rootDir);
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, `${JSON.stringify(plan, null, 2)}\n`, "utf8");
  return { path: outPath, plan };
}

export async function readAgentPlan(filePath: string): Promise<AgentPlan | null> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as AgentPlan;
    if (parsed?.framework !== "mandu" || !Array.isArray(parsed.domains)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
