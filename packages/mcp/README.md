<p align="center">
  <img src="https://raw.githubusercontent.com/konamgil/mandu/main/mandu_only_simbol.png" alt="Mandu" width="200" />
</p>

<h1 align="center">@mandujs/mcp</h1>

<p align="center">
  <strong>Mandu MCP Server</strong><br/>
  Model Context Protocol server for AI agent integration
</p>

Mandu exposes eight tools for inspecting an app, planning changes, applying typed operations, verifying results and reading framework documentation.

## Setup

From a Mandu app running Bun 1.4.0 or newer, install the server alongside the matching release of Core. For the beta channel use:

```sh
bun add -d @mandujs/mcp@beta
bunx mandu-mcp --root .
```

Configure a stdio client to run in the project directory. Replace the example path with the application root.

```json
{
  "mcpServers": {
    "mandu": {
      "command": "bunx",
      "args": ["mandu-mcp", "--root", "/path/to/project"],
      "cwd": "/path/to/project"
    }
  }
}
```

The binary name `mandu-mcp` avoids collisions with other programs named `mcp`.
Use `--global` to select the current working directory without project auto-detection.

## Default tools

| Tool | When to use it |
|---|---|
| `mandu.agent.context` | Inspect routes, project structure and diagnostics. |
| `mandu.agent.plan` | Preview an intent or bind explicit typed file operations to a revision. |
| `mandu.agent.apply` | Preview a bound plan. Request execution with `dryRun=false` only after reviewing the operations. |
| `mandu.agent.verify` | Check changes and inspect Guard and contract diagnostics. |
| `mandu.agent.repair` | Review suggested fixes or request rollback using a recorded receipt. |
| `mandu.agent.sync` | Synchronize agent configuration for the project. |
| `mandu.docs.search` | Find relevant framework documentation. |
| `mandu.docs.get` | Read a selected document. |

For a new endpoint, inspect the current routes with `mandu.agent.context` and read the nearest handler. Plan a route under `app/api/` and add a contract when needed. An intent-only plan cannot write files. Preview the typed operations, review the affected paths, then apply and run the endpoint tests. Use `mandu.agent.verify` to check the result.

The same steps are available from the CLI. For example, these commands inspect a project and verify changes:

```sh
bunx mandu agent context --json
bunx mandu check --json
bunx mandu agent verify --changed --json --write
```

## Compatibility

`MANDU_MCP_PROFILE` defaults to `agent-core`. The aliases `minimal`, `standard` and `agent-full` expose the same eight tools. Only use `internal` (legacy alias `full`) for integrations that explicitly need low-level handlers. These include operations that modify files. Profiles control tool discovery and do not enforce filesystem permissions.

The server also offers the prompts `new-feature`, `debug` and `add-crud`. Use the client's resource listing to discover project data such as `mandu://routes`, `mandu://config` and `mandu://errors`. Activity logs use `.mandu/activity.log` or `.mandu/activity.jsonl`.

## Related Packages

- [@mandujs/core](https://www.npmjs.com/package/@mandujs/core) - Core runtime
- [@mandujs/cli](https://www.npmjs.com/package/@mandujs/cli) - CLI tool

## License

MPL-2.0
