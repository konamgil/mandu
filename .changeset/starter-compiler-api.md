---
"@mandujs/core": patch
"@mandujs/cli": patch
---

Use stable TypeScript 7.1 for new apps and type checks. Isolate the JavaScript compiler API used for route discovery and client boundary transforms so the app can upgrade TypeScript independently.
Standalone scaffolding resolves MCP from the matching release channel when no sibling package is installed.
