---
"@mandujs/core": patch
"@mandujs/cli": patch
"@mandujs/mcp": patch
---

Load the Kitchen dashboard, legacy hydration scanner and internal MCP tools only when needed. Align plans with the eight default MCP tools and the commands installed in an application. Run Guard on freshly discovered routes in JSON checks, report contract diagnostics once, and omit test fixtures and inactive Labs adapters from product packages. New starter apps no longer receive ATE workflows. Explicitly disabling devtools also disables the Kitchen dashboard.
