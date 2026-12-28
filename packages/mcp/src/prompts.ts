/**
 * MCP Prompts for Mandu Framework
 *
 * Conversation templates that guide agents through common Mandu workflows.
 */

import type { Prompt, GetPromptResult } from "@modelcontextprotocol/sdk/types.js";

export const manduPrompts: Prompt[] = [
  {
    name: "new-feature",
    description: "Guide creating a new feature with routes, contracts, and islands",
    arguments: [
      { name: "description", description: "Feature description", required: true },
    ],
  },
  {
    name: "debug",
    description: "Diagnose and fix errors in the Mandu project",
    arguments: [
      { name: "symptom", description: "Error message or symptom", required: false },
    ],
  },
  {
    name: "add-crud",
    description: "Create a complete CRUD API with contracts and tests",
    arguments: [
      { name: "resource", description: "Resource name (e.g., 'products')", required: true },
    ],
  },
];

function msg(text: string): GetPromptResult {
  return { messages: [{ role: "user", content: { type: "text", text } }] };
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

type PromptHandler = (args: Record<string, string>) => GetPromptResult;

const workflow = `Inspect the project with mandu.agent.context. Use mandu.docs.search and mandu.docs.get for framework conventions.
Use mandu.agent.plan with explicit typed operations. Preview the plan with mandu.agent.apply before executing approved changes.
Run the affected tests and mandu.agent.verify. For failures, inspect mandu.agent.repair suggestions and verify again.`;

const promptHandlers: Record<string, PromptHandler> = {
  "new-feature": ({ description }) => msg(`Create a new feature: ${description}

${workflow}
Start with a file-system route. Add a contract for a public API, a slot for a separate server loader, and a client boundary only for interactive UI.`),

  debug: ({ symptom }) => msg(`Diagnose ${symptom || "the reported error"} in the Mandu project.

Use mandu.agent.context and read mandu://errors. Reproduce the symptom before editing.
Run mandu.agent.verify, inspect mandu.agent.repair suggestions, and add a regression test for the smallest fix.
Re-run the reproduction and verify the result.`),

  "add-crud": ({ resource }) => {
    const name = capitalize(resource);
    return msg(`Create a CRUD API for '${resource}'.

${workflow}
Implement GET and POST at /api/${resource} and GET, PUT and DELETE at /api/${resource}/[id].
Define Create${name}Schema, Update${name}Schema and ${name}ResponseSchema alongside the handlers.
Test successful requests, invalid inputs and missing records.`);
  },
};

/**
 * Get the prompt handler result for a given prompt name and arguments.
 */
export function getPromptResult(
  name: string,
  args: Record<string, string>,
): GetPromptResult | null {
  const handler = promptHandlers[name];
  if (!handler) return null;
  return handler(args);
}
