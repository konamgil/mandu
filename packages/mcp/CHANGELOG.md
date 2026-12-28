# @mandujs/mcp

## 0.39.0-beta.4

### Patch Changes

- [`a146d66`](https://github.com/konamgil/mandu/commit/a146d66715ebf3d2e67fa2755829c93c287854d1) Thanks [@konamgil](https://github.com/konamgil)! - Load the Kitchen dashboard, legacy hydration scanner and internal MCP tools only when needed. Align plans with the eight default MCP tools and the commands installed in an application. Run Guard on freshly discovered routes in JSON checks, report contract diagnostics once, and omit test fixtures and inactive Labs adapters from product packages. New starter apps no longer receive ATE workflows. Explicitly disabling devtools also disables the Kitchen dashboard.

- Updated dependencies [[`a146d66`](https://github.com/konamgil/mandu/commit/a146d66715ebf3d2e67fa2755829c93c287854d1), [`57a47b9`](https://github.com/konamgil/mandu/commit/57a47b9918b703e5e1ae6d394af592840ad883f6)]:
  - @mandujs/core@0.55.0-beta.4

## 0.39.0-beta.3

### Patch Changes

- [`3e30a03`](https://github.com/konamgil/mandu/commit/3e30a03e1d576a80ee9f29f0e1ac5d32d25b920d) Thanks [@konamgil](https://github.com/konamgil)! - Update the development and release toolchain, starter projects, and default Docker and Railway deployments to Bun 1.5.0. Keep Bun 1.4.0 as the minimum supported runtime.

- Updated dependencies [[`3e30a03`](https://github.com/konamgil/mandu/commit/3e30a03e1d576a80ee9f29f0e1ac5d32d25b920d)]:
  - @mandujs/core@0.55.0-beta.3

## 0.39.0-beta.2

### Patch Changes

- [#328](https://github.com/konamgil/mandu/pull/328) [`fe2a953`](https://github.com/konamgil/mandu/commit/fe2a953deb173efeb8a3adc500792efe3f6ccbb3) Thanks [@konamgil](https://github.com/konamgil)! - Distinguish missing Tailwind platform bindings from blocked or failed native loads in CSS builds and diagnose reports.

- Updated dependencies [[`fe2a953`](https://github.com/konamgil/mandu/commit/fe2a953deb173efeb8a3adc500792efe3f6ccbb3), [`fe2a953`](https://github.com/konamgil/mandu/commit/fe2a953deb173efeb8a3adc500792efe3f6ccbb3)]:
  - @mandujs/core@0.55.0-beta.2

## 0.39.0-beta.1

### Minor Changes

- [`7fd072a`](https://github.com/konamgil/mandu/commit/7fd072a7516b9625902b03c28f701726ad2b553a) Thanks [@konamgil](https://github.com/konamgil)! - Require Bun 1.4 across the stable Mandu product packages, generated projects, CI, deployment artifacts, and container images. Preserve UTC as the default scheduler timezone despite Bun 1.4's new local-time default, make atomic client-build publication resilient to Windows build-output handle races, validate Windows lock consistency without a nested package-manager process, bound Windows reference-app subprocess shutdown, enforce Bun 1.4's Argon2 minimum memory cost with a clear configuration error, keep percent-encoded cookie names stable across runtime versions, isolate optional desktop peers from Bun 1.4 FFI type changes until runtime loading, and use bounded Bun 1.4 file-level parallelism for the CLI test suite.

### Patch Changes

- Updated dependencies [[`7fd072a`](https://github.com/konamgil/mandu/commit/7fd072a7516b9625902b03c28f701726ad2b553a), [`7fd072a`](https://github.com/konamgil/mandu/commit/7fd072a7516b9625902b03c28f701726ad2b553a)]:
  - @mandujs/core@0.55.0-beta.1

## 0.39.0-beta.0

### Minor Changes

- [`762e09a`](https://github.com/konamgil/mandu/commit/762e09a9a6c7b947c5b71c6169537a32d483d5ea) Thanks [@konamgil](https://github.com/konamgil)! - Establish the stable Mandu product boundary around Core, CLI, and MCP. Enforce reachable package imports and Core runtime/safety/actions ownership, remove CLI and MCP runtime coupling to Labs packages, split product verification and publishing from Labs release trains, and make generated-artifact Guard checks precise and AST-based. Converge the public surface to six official CLI commands, twelve Core exports including a compatibility shim and codemod, and eight default MCP actions. Retire provider deployment execution in favor of a provider-neutral production artifact contract. Add executable typed agent plans with exact scope, SHA-256/base-revision preconditions, idempotent receipts, built-in verification, touched-file snapshots, automatic failure rollback, and conflict-safe explicit rollback shared by CLI and MCP. Establish three release-blocking reference workflows for SaaS auth, contract CRUD, and realtime interactivity across Linux, Windows, and macOS install rehearsals, and make production handler/prerender failures fail closed.

### Patch Changes

- [`762e09a`](https://github.com/konamgil/mandu/commit/762e09a9a6c7b947c5b71c6169537a32d483d5ea) Thanks [@konamgil](https://github.com/konamgil)! - Pin generated projects and deployment artifacts to Bun 1.3.14 while retaining Bun 1.3.12 as the supported runtime floor.

- Updated dependencies [[`762e09a`](https://github.com/konamgil/mandu/commit/762e09a9a6c7b947c5b71c6169537a32d483d5ea), [`762e09a`](https://github.com/konamgil/mandu/commit/762e09a9a6c7b947c5b71c6169537a32d483d5ea)]:
  - @mandujs/core@0.55.0-beta.0

## 0.38.12

### Patch Changes

- Track the @mandujs/core 0.54.20 release (server page `searchParams` prop fix) by refreshing internal Mandu dependency ranges.

## 0.38.11

### Patch Changes

- Harden hydration runtime quality gates with compiler-owned boundary coverage, browser E2E matrix cases for default and async wrappers, interaction and streaming hydration, legacy props fallbacks, stale manifest diagnostics, shared props serialization, and agent/MCP hydration workflow reporting.

- Updated dependencies []:
  - @mandujs/core@0.54.19

## 0.38.10

### Patch Changes

- Add compiler-owned client boundary metadata, boundary-local hydration props, and route boundary inspection.

  The core runtime and bundler now preserve transformed client boundary props through SSR and generated hydration runtime paths, fail unsupported boundary shapes earlier, and validate discovered client exports. The CLI SSR bundled import path applies the same boundary transform and diagnostics. The MCP server exposes route boundary metadata through `mandu.route.boundaries`.

- Updated dependencies []:
  - @mandujs/core@0.54.18

## 0.38.9

### Patch Changes

- Capture inline client component props through SSR server wrappers and infer missing client export names at runtime.

- Updated dependencies []:
  - @mandujs/core@0.54.17

## 0.38.8

### Patch Changes

- Update internal Mandu dependency ranges for the hydration payload fix release.

## 0.38.7

### Patch Changes

- Refresh internal dependency ranges for the route-level named client bundle fix.

- Updated dependencies []:
  - @mandujs/core@0.54.13

## 0.38.6

### Patch Changes

- Refresh internal dependency ranges for the fast-refresh island bundle fix.

- Updated dependencies []:
  - @mandujs/core@0.54.12

## 0.38.5

### Patch Changes

- Refresh internal dependency ranges for the route client entry resolution fix.

- Updated dependencies []:
  - @mandujs/core@0.54.11

## 0.38.4

### Patch Changes

- Refresh internal dependency ranges for the core route client detection fix.

- Updated dependencies []:
  - @mandujs/core@0.54.10

## 0.38.3

### Patch Changes

- Refresh internal Mandu dependency metadata for the route-level hydration wrapper fix.

## 0.38.2

### Patch Changes

- Unify hydration diagnostics around runtime status, page client mounts, and nested islands.

- Updated dependencies []:
  - @mandujs/core@0.54.8

## 0.38.1

### Patch Changes

- Refresh internal dependency ranges for the core passthrough client page fix release.

## 0.38.0

### Minor Changes

- Add a runtime hydration probe MCP tool and harden core hydration, watcher, and SQLite migration diagnostics.

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.54.6

## 0.37.4

### Patch Changes

- Add the official `mandu.agent.*` MCP surface (`context`, `plan`, `apply`, `verify`, `repair`, `sync`), make `agent-core` the reduced default profile, and preserve legacy profile names through compatibility mapping.
- Add `mandu-agent-workflow` as the root skill and align all domain skills behind the canonical `context -> plan -> apply -> verify -> repair` loop.

- Updated dependencies []:
  - @mandujs/core@0.54.5

## 0.37.3

### Patch Changes

- [`fbfbf36`](https://github.com/konamgil/mandu/commit/fbfbf36c404edb2831dd1080427d8071cfe1690d) Thanks [@konamgil](https://github.com/konamgil)! - Clarify hydration skill guidance so islands use the supported object API and inline interactive regions use partials.

- [`9ecb049`](https://github.com/konamgil/mandu/commit/9ecb049add40f51c0113b4acb866d7806b82f717) Thanks [@konamgil](https://github.com/konamgil)! - Support the official SSR page plus inline partial hydration pattern by emitting partial DOM markers, building `*.partial.tsx` client bundles, and preserving loader data shape during hydration serialization.

- [`23502f8`](https://github.com/konamgil/mandu/commit/23502f89d7036e032ea129058dfbcd569d56a806) Thanks [@konamgil](https://github.com/konamgil)! - Align guard policy between CLI and MCP, make one-shot guard/check commands exit cleanly, generate init lockfiles from validated config, and keep lefthook templates Windows-portable.

- Updated dependencies [[`8dbdc20`](https://github.com/konamgil/mandu/commit/8dbdc20ac04f5ace48eb579f9f50619d1e6a67fc), [`9ecb049`](https://github.com/konamgil/mandu/commit/9ecb049add40f51c0113b4acb866d7806b82f717), [`23502f8`](https://github.com/konamgil/mandu/commit/23502f89d7036e032ea129058dfbcd569d56a806)]:
  - @mandujs/core@0.54.3

## 0.37.2

### Patch Changes

- Fix issue #273 dogfooding regressions across SSR data documentation, island guidance, dev routing, generators, diagnostics, deploy inference, generated import guards, metadata routes, and JSX title hoisting.

- Updated dependencies []:
  - @mandujs/core@0.54.2
  - @mandujs/ate@0.26.1
  - @mandujs/skills@0.20.1

## 0.37.0

### Minor Changes

- [`b96f439`](https://github.com/konamgil/mandu/commit/b96f439a246a26edaf50104522cacb4d49a533e8) Thanks [@konamgil](https://github.com/konamgil)! - Agent DevTools P0 cycle (plan 18): expose `mandu.devtools.context` MCP tool, expand the Agent Supervisor context pack with build/diagnose/diff signals, and align Kitchen UI tokens to the mandujs.com Stitch system.

  - `@mandujs/core`: `AgentContextPack` now classifies `build-broken` (missing/stale `.mandu/manifest.json`, `manifest_freshness` diagnose error) and `boot-breaking` (`nested_internal_core`, `package_export_gaps`, `manifest_validation`) ahead of hydration/runtime errors. New optional inputs: `bundleManifest`, `diagnoseReport`, `changedFiles`. The `/__kitchen/api/agent-context` handler collects all three with fail-safe collectors and supports `?bundle=0&diagnose=0&diff=0` skip toggles for latency control. Kitchen UI CSS tokens swap to the Stitch palette (Peach `#FF8C66` / Dark Brown `#4A3222` / Cream `#FFFDF5`) with Pretendard + Nunito + Consolas, hard shadow on primary buttons.
  - `@mandujs/mcp`: new `mandu.devtools.context` tool returns the full Agent Supervisor context pack in a single call so agents can self-orient without opening Kitchen. Three boolean toggles (`includeBundle`, `includeDiagnose`, `includeDiff`) mirror the HTTP query params. Backward-compatible underscore alias `mandu_devtools_context`. Requires `mandu dev` to be running.

### Patch Changes

- Updated dependencies [[`b96f439`](https://github.com/konamgil/mandu/commit/b96f439a246a26edaf50104522cacb4d49a533e8), [`48743ed`](https://github.com/konamgil/mandu/commit/48743edec9708e16e73a57e0b11061fe452f04eb)]:
  - @mandujs/core@0.54.0
  - @mandujs/ate@1.0.0
  - @mandujs/skills@1.0.0

## 0.36.3

### Patch Changes

- Updated dependencies [[`72345c3`](https://github.com/konamgil/mandu/commit/72345c38c55ec2418a94ec686de49700e6f5b8bd)]:
  - @mandujs/core@0.53.3
  - @mandujs/skills@0.19.1
  - @mandujs/ate@0.25.2

## 0.36.2

### Patch Changes

- Bump `@mandujs/core` peer dep range to `^0.53.2` to track the resource DB generation + hydration gate fixes shipped in core 0.53.2.

## 0.36.1

### Patch Changes

- Updated dependencies [[`4a3379f`](https://github.com/konamgil/mandu/commit/4a3379f6fc98ad64732caab26a84a7eea32cbec1)]:
  - @mandujs/core@0.53.0

## 0.36.0

### Minor Changes

- [`aeb9657`](https://github.com/konamgil/mandu/commit/aeb9657e3eaf59c012530ec5bf3577c90514e03d) Thanks [@konamgil](https://github.com/konamgil)! - feat(#245 M4 Phase 2): DESIGN.md write tools — extract / patch / propose / diff_upstream

  Closes the gap between the M4 read tools and the §3.5 incremental
  design loop. Agents and humans can now go from "scan the project"
  to "patch DESIGN.md" without leaving MCP / CLI.

  **New core helpers** (`@mandujs/core/design`)

  - `extractDesignTokens(rootDir, options)` — walks `src/**` + `app/**`,
    collects color literals, font-family declarations, and recurring
    className combos. Returns proposals with occurrence count + 0..1
    confidence. Filters out tokens already represented in the existing
    DesignSpec.
  - `patchDesignMd(source, op)` / `patchDesignMdBatch(source, ops)` —
    section-safe add / update / remove that touches only one row in one
    H2 section. Free-form prose between rows is preserved. Pure — no
    filesystem.
  - `diffDesignSpecs(local, upstream)` — per-section added / changed /
    removed tokens (color / typography / layout / shadow) plus
    `sectionPresenceChanged`. Pure.

  **New MCP tools**

  - `mandu.design.extract` — read-only proposal generator.
  - `mandu.design.patch` — apply add/update/remove (single op or batch).
    Defaults to dry-run; pass `dry_run: false` to actually rewrite.
  - `mandu.design.propose` — extract + dry-run patch in one call. The
    workflow agents reach for in the §3.5 inner loop ("look at what
    surfaced, show the user, ask to apply").
  - `mandu.design.diff_upstream` — fetch an awesome-design-md slug and
    diff against the local DESIGN.md per section.

  17 core tests (extract / patch / batch / diff) + 4 MCP tests cover
  dry-run safety, partial-batch success, slug-insensitive key matching,
  section-presence detection, and "no operations" / missing-DESIGN.md
  error surfaces.

  Closes M4 Phase 2 — only M5 (Agent Loop & DX) remains in #245.

### Patch Changes

- Updated dependencies [[`aeb9657`](https://github.com/konamgil/mandu/commit/aeb9657e3eaf59c012530ec5bf3577c90514e03d)]:
  - @mandujs/core@0.52.0

## 0.35.0

### Minor Changes

- [`274e7a3`](https://github.com/konamgil/mandu/commit/274e7a3a47cdd5ad736e02f1301d7f434f4de93b) Thanks [@konamgil](https://github.com/konamgil)! - feat(#245 M4): MCP design discovery — 4 read tools

  AI agents can now query the project's design system through MCP
  without grepping the codebase or guessing at component names.

  **New MCP tools** (all read-only)

  - **`mandu.design.get`** — DESIGN.md by section. Pass `section: 'color-palette'`
    (or any of the 9 ids) for one slice; default `'all'` returns the
    full parsed spec. `include_raw: true` includes original markdown
    bodies alongside structured tokens.
  - **`mandu.design.prompt`** — DESIGN.md §9 Agent Prompts. Pre-warm
    payload an agent loads before starting UI work. Empty array + hint
    when the section is unpopulated.
  - **`mandu.design.check`** — Run `DESIGN_INLINE_CLASS` Guard rule on
    a single file. Same engine the project-wide `mandu guard check`
    uses (M2), but scoped so an agent can preview violations on a file
    it's about to edit.
  - **`mandu.component.list`** — Walks `src/client/shared/ui/` and
    `src/client/widgets/` for exported React components, picks up
    JSDoc descriptions, and captures `<Name>Props` interface fields
    via AST-light extraction. `count_usage: true` adds usage counts
    across `src/**` / `app/**`.

  **New core export**: `checkFileForDesignInlineClasses(rootDir, file, config)`
  in `@mandujs/core/guard/design-inline-class` — single-file scan
  sharing the same scanner the project-wide check uses.

  12 new MCP tests cover happy paths, missing-DESIGN.md / unknown-
  section error surfaces, the §7-derived auto-forbid behaviour on a
  single-file check, and component category filtering / usage counts.

  Phase 1 of M4 — Phase 2 (write tools: `mandu.design.extract`,
  `.patch`, `.propose`, `.diff_upstream`) is deferred to a follow-up
  PR per the v2 plan §4.3.

### Patch Changes

- Updated dependencies [[`274e7a3`](https://github.com/konamgil/mandu/commit/274e7a3a47cdd5ad736e02f1301d7f434f4de93b)]:
  - @mandujs/core@0.51.0

## 0.34.2

### Patch Changes

- Updated dependencies [[`e41e3af`](https://github.com/konamgil/mandu/commit/e41e3af8cf6f7cb5fb552ca3a402c3e9cf1a89e7)]:
  - @mandujs/core@0.50.0

## 0.34.1

### Patch Changes

- Updated dependencies [[`0eb7ce7`](https://github.com/konamgil/mandu/commit/0eb7ce723004dcc1be08232ec6e7a818d0e73cb2)]:
  - @mandujs/core@0.49.0

## 0.34.0

### Minor Changes

- [`fcaa77d`](https://github.com/konamgil/mandu/commit/fcaa77d7d01353fd63a1c69f0a61bde674a78d4f) Thanks [@konamgil](https://github.com/konamgil)! - feat(#250 M4): brain-validated deploy intent inference

  `mandu deploy:plan --use-brain` (and the MCP `mandu.deploy.plan`
  tool with `use_brain: true`) wraps the offline heuristic with the
  OAuth-backed brain adapter. The brain confirms or refines each
  route's intent without ever blocking the pipeline:

  **Wrap-not-replace shape**

  - Heuristic runs first (cost cap: ~80% of routes correct, $0).
  - Brain weighs in on the same context and writes its own JSON.
  - Output is parsed → Zod-validated → re-checked against route shape
    (`isStaticIntentValidFor`). Any failure falls back to heuristic
    with a rationale prefix that explains why.

  **Failure modes (all silent fall-back)**

  - LLM throws (network, auth, rate limit) — heuristic survives.
  - LLM returns empty / non-JSON — heuristic survives.
  - LLM returns JSON that fails the Zod schema — heuristic survives.
  - LLM returns `runtime: "static"` on a dynamic page without
    `generateStaticParams` — heuristic survives.

  **Surfacing the brain status**

  - CLI: `🧠 Using brain (openai) to refine heuristic intents.` plus
    a clear "Run `mandu brain login --provider=openai`" hint when
    `--use-brain` is passed without a token.
  - MCP: response carries `brain_status` (`used:openai`,
    `unavailable:needs_login`, `unavailable:opted_out`,
    `not_requested`) so agents can drive the login flow programmatically.

  **New core export**: `inferDeployIntentWithBrain({ adapter })` —
  the same wrapper kitchen / future MCP surfaces can plug in.

  9 brain inferer tests cover happy path, partial-output merging,
  fenced-JSON stripping, every fallback class, and `failOnError`
  propagation. CLI and MCP gain integration tests for the
  no-token / brain-active branches.

### Patch Changes

- Updated dependencies [[`fcaa77d`](https://github.com/konamgil/mandu/commit/fcaa77d7d01353fd63a1c69f0a61bde674a78d4f)]:
  - @mandujs/core@0.48.0

## 0.33.0

### Minor Changes

- [`1672c27`](https://github.com/konamgil/mandu/commit/1672c27ebdaa0882278141f26625f2bf9351979a) Thanks [@konamgil](https://github.com/konamgil)! - feat(mcp/#250): `mandu.deploy.plan` + `mandu.deploy.compile` tools

  Two MCP tools that expose the M1/M3 deploy-intent pipeline to AI
  agents without going through the CLI:

  - **`mandu.deploy.plan`** — runs the offline heuristic over the
    routes manifest and the existing intent cache. Returns a structured
    per-route diff (route_id, kind, runtime, previous_runtime,
    rationale, source) plus validation warnings. Default `apply: false`
    is read-only; agents review the diff and call again with
    `apply: true` to atomically write `.mandu/deploy.intent.json`.
    `reinfer: true` forces re-inference even on unchanged hashes.

  - **`mandu.deploy.compile`** — compiles the manifest + cache into a
    concrete `vercel.json`. Returns the config object, per-route
    summary, and compile warnings (e.g. #248 runtime gaps). Read-only.
    Phase 1 supports `target: "vercel"` only.

  Both tools share the same `@mandujs/core/deploy` engine the CLI uses,
  so agents and humans see identical results. 8 new MCP tests cover the
  default (read-only) path, apply, explicit override preservation,
  empty-cache error path, and unknown-target rejection.

## 0.32.4

### Patch Changes

- Updated dependencies [[`9e9741f`](https://github.com/konamgil/mandu/commit/9e9741f46e20da586fbb1041738e6e1b8afb95f7)]:
  - @mandujs/core@0.47.0

## 0.32.3

### Patch Changes

- [`aad5d69`](https://github.com/konamgil/mandu/commit/aad5d695889ff9f59a6a1381969c0c70f2cfd80e) Thanks [@konamgil](https://github.com/konamgil)! - refactor(brain): remove Ollama tier; cloud OAuth is the only non-template adapter

  The local-LLM (Ollama) tier is gone. The brain resolver now resolves
  in priority order **openai → anthropic → template**, and the
  `adapter` config union no longer accepts `"ollama"`. The `ollama` npm
  dependency is removed from `@mandujs/core`.

  `BrainAdapterResolution` gains a `needsLogin: boolean` field so
  interactive surfaces can detect "fell back to template because the
  user has no token" vs "fell back because the user opted out". The new
  `ensureBrainLogin()` helper in `@mandujs/cli` reads that signal and
  prompts to run `mandu brain login --provider=openai` when needed.

  `mandu brain status` surfaces the same hint inline. The MCP
  `mandu.brain.status` tool exposes `needs_login` + `login_hint` so AI
  agents can drive the login flow programmatically.

  **Migration**: any `ManduConfig` block that set `brain.adapter = "ollama"`
  or `brain.ollama.*` must be removed — the schema now rejects them.
  Default behavior (omitted block) is unchanged: auto-resolves to the
  best available cloud tier, falls back to template otherwise.

- Updated dependencies [[`aad5d69`](https://github.com/konamgil/mandu/commit/aad5d695889ff9f59a6a1381969c0c70f2cfd80e), [`aad5d69`](https://github.com/konamgil/mandu/commit/aad5d695889ff9f59a6a1381969c0c70f2cfd80e)]:
  - @mandujs/core@0.46.0

## 0.32.2

### Patch Changes

- Updated dependencies [[`117fd08`](https://github.com/konamgil/mandu/commit/117fd08c674e2e13d60f8a66295caf23eae1db78), [`4faa29d`](https://github.com/konamgil/mandu/commit/4faa29d2c528718f15a9f62ce16c25da0a6758d4), [`eceec68`](https://github.com/konamgil/mandu/commit/eceec68445d8674a54be4fd27020b014c5c2ed6c)]:
  - @mandujs/core@0.45.0

## 0.32.1

### Patch Changes

- Updated dependencies [[`b3f3899`](https://github.com/konamgil/mandu/commit/b3f389979d236c3b8977f4a95dc11796ef14a112)]:
  - @mandujs/core@0.44.0

## 0.32.0

### Minor Changes

- [`fe765d1`](https://github.com/konamgil/mandu/commit/fe765d1c5c0d054ea890f5c38a1c6f3751226dba) Thanks [@konamgil](https://github.com/konamgil)! - feat: lint as default guardrail across CLI, MCP, and skills

  Positions oxlint as the third guardrail axis alongside `mandu guard`
  (architecture) and `tsgo` (types). Every Mandu surface now treats
  lint as a first-class default:

  - **`mandu check`** — runs oxlint when available, adds the result to
    the health score. Errors flip exit; warnings are reported.
  - **`mandu build`** — pre-build lint gate. Errors block the build;
    `--no-lint` opts out for emergency deploys.
  - **`mandu init` templates** — `default` / `auth-starter` /
    `realtime-chat` ship `lefthook.yml` (pre-push: typecheck + lint
    in parallel), `lefthook` devDep, and `prepare: "lefthook install"`.
  - **MCP tools** — new `mandu.lint` (read-only runner) and
    `mandu.lint.setup` (destructive installer wrapping the CLI
    command). `dryRun: true` previews.
  - **Skills** — new `mandu-lint` SKILL.md covering guardrail
    positioning, setup, type-aware, safe-autofix pattern, and
    anti-patterns. `mandu-guard-guide` gains a 3-axis header.
    `mandu-mcp-verify` fast path becomes 4-parallel (lint joins
    ate/guard/doctor) with a new lint drill-down branch.
    `mandu-mcp-safe-change` Step 4 explicitly includes lint.

### Patch Changes

- Updated dependencies [[`fe765d1`](https://github.com/konamgil/mandu/commit/fe765d1c5c0d054ea890f5c38a1c6f3751226dba)]:
  - @mandujs/skills@0.19.0

## 0.31.0

### Minor Changes

- [`ad21b50`](https://github.com/konamgil/mandu/commit/ad21b50a5740754031a39f36d484f30ecb93013c) Thanks [@konamgil](https://github.com/konamgil)! - feat: #240 React Compiler + #241 island UX + #242 content watch + #243 docs MCP

  **#240 — React Compiler opt-in** (@mandujs/core, @mandujs/cli)

  - New `@mandujs/core/bundler/plugins/react-compiler` — inline-ported
    Bun plugin that runs `babel-plugin-react-compiler` over the
    client-bundle path (islands / `"use client"` / partial). SSR paths
    are deliberately skipped — re-render memoization has zero value on
    a one-shot HTML render.
  - `ManduConfig.experimental.reactCompiler.{enabled,compilerConfig,strict}`
    — opt-in flag + passthrough config + Phase-2 CI-strict switch.
  - `@babel/core` + `babel-plugin-react-compiler` declared as optional
    peer deps; missing install degrades to a logged warning.
  - React peer pinned to `^19.2.0` across root + core + all three user
    templates (react-compiler runtime needs ≥19.1).
  - Dev bundler forwards the flag through every `buildClientBundles()`
    rebuild path; CLI `mandu dev` reads `config.experimental.reactCompiler`.
  - **Phase 2** — `mandu check` runs `eslint-plugin-react-compiler`
    over the exact files the bundler would compile and surfaces
    bailouts. `strict: true` makes any bailout a non-zero exit. ESLint
    - plugin are optional peers; missing install skips diagnostics with
      a warning.
  - New `docs/architect/react-compiler.md` — activation, scope, peer
    deps, bailout behaviour, dev/prod trade-offs, CI-strict mode.

  **#241 — island authoring UX fixes** (@mandujs/core)

  - Export `Mandu` alias of `ManduClient` so the README's documented
    `Mandu.island/filling` shape resolves at runtime.
  - `scanIslandFiles()` now also descends into `_components/` +
    `_islands/` sibling folders (one level) — previously only the
    page's own directory was scanned, silently dropping co-located
    islands.
  - `CompiledIsland` is now a callable React component whose body
    throws a clear `[Mandu Island] Islands are page-level client
bundles …` message pointing at `partial()` — replaces React's
    opaque "Element type is invalid... got: object" error.

  **#242 — content collection dev server watcher** (@mandujs/core, @mandujs/cli)

  - `Collection` constructor registers into a module-scoped Set;
    `getRegisteredCollections()` + `invalidateAllCollections()` exposed
    from `@mandujs/core/content`.
  - Dev bundler watches `content/` by default, classifier routes
    `*.{mdx,md,yaml,yml,json}` under that directory to a new
    `content-change` batch kind, and `handleContentChange` invalidates
    every registered collection + fires optional `onContentChange`
    callback.
  - CLI `mandu dev` wires the callback to a `full-reload` HMR
    broadcast so sidebars / route trees refresh without a manual
    restart.

  **#243 — docs MCP tools** (@mandujs/mcp)

  - `mandu.docs.search({ query, scope?, limit?, includeBody? })` —
    offline keyword search over the project's `docs/` markdown tree.
    Scored by title / body hits, bounded (5 000 files max, 280-char
    excerpts), traversal-safe.
  - `mandu.docs.get({ slug })` — fetch a single markdown page by
    relative slug. Pairs with `search` for ground-truth answers.

  Both tools are read-only, offline, and add zero new dependencies.

### Patch Changes

- [`f92151b`](https://github.com/konamgil/mandu/commit/f92151b2ef129b1dff068024fb527b443874d50e) Thanks [@konamgil](https://github.com/konamgil)! - feat(guard): #follow-up-E `mandu guard --type-aware` bridge

  Wires `oxlint --type-aware` (tsgolint) into Mandu Guard as an opt-in
  type-aware lint layer that runs after the architecture / layer check.

  - **`@mandujs/core/guard/tsgolint-bridge`** — new module. Spawns
    `oxlint --type-aware --format=json` with `Bun.spawn`, translates each
    diagnostic into the existing `Violation` contract, and returns a
    `{ violations, summary, skipped? }` envelope. Graceful skip when the
    binary is absent (`node_modules/.bin/oxlint[.exe]` missing →
    `{ skipped: "oxlint-not-installed" }`). 60s wall-clock timeout
    (`MANDU_TSGOLINT_TIMEOUT_MS` env override for slow agents).

  - **`ManduConfig.guard.typeAware`** — new optional config block.
    Fields: `rules?: string[]` (allowlist), `severity?: "off"|"warn"|"error"`,
    `configPath?: string`. Declaring the block flips the default to "on"
    for `mandu guard`; the CLI's `--no-type-aware` flag always wins.

  - **`mandu guard --type-aware` / `--no-type-aware`** — CLI flags on
    `guard-arch`. Type-aware errors flip the exit code; warnings alone
    stay green (CI flag escalates warnings, matching the architecture
    pass). JSON output mode emits a secondary `{ typeAware }` JSON document.

  - **`mandu_guard_check` MCP tool** — gains a `typeAware?: boolean`
    input field; response JSON mirrors the CLI shape via a new
    `typeAware` field (skip reason, summary, violations).

  No new runtime dependencies — `oxlint` stays a user-side dev dep.
  Existing architecture-layer Guard tests unchanged (272 pass). Adds
  21 new tests (15 bridge + 6 CLI) covering rule-id normalization,
  severity mapping, diagnostic translation, binary resolution,
  graceful skip, severity=off short-circuit, filter allowlist, and
  CLI exit-code gating.

- Updated dependencies [[`f92151b`](https://github.com/konamgil/mandu/commit/f92151b2ef129b1dff068024fb527b443874d50e), [`ad21b50`](https://github.com/konamgil/mandu/commit/ad21b50a5740754031a39f36d484f30ecb93013c)]:
  - @mandujs/core@0.43.0

## 0.30.0

### Minor Changes

- [`cb32140`](https://github.com/konamgil/mandu/commit/cb32140b58aef9cc8d78a5d4975329cc8d81b2a7) Thanks [@konamgil](https://github.com/konamgil)! - #237 — mandu.ate.run / mandu_ate_run scope filters (onlyFiles, onlyRoutes, grep),
  mandu.dev.start TCP port polling against server.port from mandu.config.ts (fallback 3333),
  and mandu.brain.status suggestions[] pointing at the current tier's LLM invocation paths.
  Tool descriptions for mandu.ate.heal and mandu.brain.doctor clarify their LLM-call
  behaviour. No new runtime dependencies; TCP probe uses node:net.

### Patch Changes

- Updated dependencies [[`cb32140`](https://github.com/konamgil/mandu/commit/cb32140b58aef9cc8d78a5d4975329cc8d81b2a7)]:
  - @mandujs/ate@0.25.1

## 0.29.0

### Minor Changes

- [`e56697e`](https://github.com/konamgil/mandu/commit/e56697eaabef2d615f9d637f8b10d152006a0975) Thanks [@konamgil](https://github.com/konamgil)! - feat(ate,mcp): stream run events to eventBus — activity monitor sees ATE flow

  ATE runner now emits six structured events per `mandu.ate.run`
  invocation (`run_start`, `spec_progress`, `spec_done`,
  `failure_captured`, `artifact_saved`, `run_end`) on the
  `@mandujs/core/observability` singleton eventBus. Activity monitor
  subscribes to `type: "ate"` and renders per-spec pass/fail lines,
  `failure.v1` kind summaries, and artifact directory paths in pretty
  mode; JSON mode streams each event verbatim to
  `.mandu/mcp-activity.jsonl` for agent consumption.

  Eliminates the black-box problem where `mandu.ate.run` looked like a
  single opaque tool call in the monitor — agents and humans can now see
  which spec is running, which failed, what kind of failure (selector
  drift / contract mismatch / hydration timeout / ...), and where the
  `trace.zip` landed.

  Also resolves #238 end-to-end:

  - `mandu.ate.run` / `mandu_ate_run` MCP handlers pipe `spec_done`
    events through `notifications/progress` so long runs no longer look
    hung. Accepts an optional `progressToken` from the client;
    gracefully falls back to the ATE `runId` when unset.
  - Timeout / cancel paths now persist a partial `results.json` under
    `.mandu/reports/run-<runId>/` (completed specs + captured failures +
    runId) so `mandu.ate.heal` stays reachable even when Playwright hit
    the 10-min watchdog.

  Core changes:

  - `EventType` union gains `"ate"` as a first-class category so
    observability consumers (SQLite store, Prometheus exporters) can
    scope queries.

  ATE changes:

  - `runSpec()` emits the canonical six-event lifecycle.
  - `artifact-store`'s `writeTextArtifact` / `stageArtifact` emit
    `artifact_saved` on each write.
  - New `AteMonitorEvent` discriminated union exported from
    `@mandujs/ate`.
  - New `emitAteEvent` + typed wrappers (`emitRunStart`, ...) exported
    for downstream emitters.

  MCP changes:

  - `ActivityMonitor` subscribes to `eventBus.on("ate")`, renders pretty
    rows (start / per-spec pass-fail / end + inlined failure kind) and
    emits verbatim JSON lines to `activity.jsonl`.
  - New `ATE-RUN` / `ATE-PASS` / `ATE-FAIL` display tokens in
    `TOOL_ICONS`.
  - `ateRunTools` / `ateTools` accept an optional `Server` instance so
    `notifications/progress` flow through the MCP transport; tests that
    boot without a server gracefully no-op.
  - New `createAteProgressTracker` + `writePartialResults` exports for
    downstream reuse and testing.

  No new runtime dependencies. Typecheck clean across all 7 packages.
  18 new tests (ate: 5, mcp activity-monitor: 3, mcp progress: 5, plus
  existing regression coverage).

### Patch Changes

- Updated dependencies [[`e56697e`](https://github.com/konamgil/mandu/commit/e56697eaabef2d615f9d637f8b10d152006a0975)]:
  - @mandujs/core@0.42.0
  - @mandujs/ate@0.25.0

## 0.28.2

### Patch Changes

- [`02d5ef2`](https://github.com/konamgil/mandu/commit/02d5ef22f186577f42a13e1081f57754cc4fb617) Thanks [@konamgil](https://github.com/konamgil)! - fix(mcp): #236 clear error when a stale nested @mandujs/core resolves

  When Bun's installer placed `node_modules/@mandujs/mcp/node_modules/@mandujs/core@0.39.0`
  alongside the hoisted top-level `@mandujs/core@0.41.1`, the MCP brain
  handlers crashed with `getCredentialStore is not a function` /
  `undefined is not a constructor` — no hint about where the stale copy
  came from.

  - `@mandujs/core` now exports `__MANDU_CORE_VERSION__`, read at module
    load time directly from the package's own `package.json` so the
    value can never drift from the published version.
  - `@mandujs/mcp` asserts the brain-auth surface (`getCredentialStore`,
    `resolveBrainAdapter`, `ChatGPTAuth`, `AnthropicOAuthAdapter`,
    `revokeConsent`) on every brain MCP call. Missing exports throw with
    the actual version that resolved, an explanation of why it happened
    (Bun nested-install quirk), and the one-line fix
    (`rm -rf node_modules bun.lock && bun install`).

  The underlying Bun install behavior is not fixed here — that's an
  upstream bug / hoisted-linker interaction — but the failure is now
  diagnosable in one error line instead of a cryptic undefined call.

- Updated dependencies [[`02d5ef2`](https://github.com/konamgil/mandu/commit/02d5ef22f186577f42a13e1081f57754cc4fb617)]:
  - @mandujs/core@0.41.2

## 0.28.1

### Patch Changes

- [`e73b68d`](https://github.com/konamgil/mandu/commit/e73b68df10bb006a675794a1b4eaec6442fe015e) Thanks [@konamgil](https://github.com/konamgil)! - fix(brain): resolver + status now see ChatGPT session token; MCP login spawns codex directly

  Two bugs landed together:

  1. After `mandu brain login --provider=openai` succeeded the resolver
     still reported `Active tier: ollama`. `resolveBrainAdapter` only
     probed the keychain and ignored `~/.codex/auth.json`. Added
     `probeChatGPTAuth()` hook (checks via `ChatGPTAuth.isAuthenticated`)
     to both the explicit-openai path and the auto-resolve path. CLI
     `brain status` now shows `openai : logged in (ChatGPT session at
...auth.json, managed by @openai/codex)`.

  2. MCP `mandu.brain.login` previously bailed with `{ ok: false,
reason: "not_a_tty" }` because an MCP server has no terminal. But
     Codex CLI itself opens the user's default browser via OS handlers
     (`start` / `open` / `xdg-open`) — a TTY isn't required. Rewrote
     the MCP handler to `spawn('npx @openai/codex login')` as a child
     process, capture stdout for the OAuth URL, and poll for
     `~/.codex/auth.json` up to `waitMs` (default 3 min). Works from
     any MCP client without requiring a `pty` MCP.

  Resolver gets a new `probeChatGPTAuth` option on
  `BrainAdapterConfig` (tests inject a stub returning `{ authenticated:
false, path: null }` so the developer's real auth.json doesn't leak
  into unit-test expectations).

- Updated dependencies [[`e73b68d`](https://github.com/konamgil/mandu/commit/e73b68df10bb006a675794a1b4eaec6442fe015e)]:
  - @mandujs/core@0.41.1

## 0.28.0

### Minor Changes

- [`a76eb21`](https://github.com/konamgil/mandu/commit/a76eb21625d9b1fa6bba074c8efe347662f316c6) Thanks [@konamgil](https://github.com/konamgil)! - feat(mcp/brain): expose login / logout / status as MCP tools

  Three new MCP tools make the brain auth surface usable from agents
  (Cursor / Claude Code / Codex) without dropping to the CLI:

  - `mandu.brain.status` — read-only. Returns the active adapter tier,
    reason, backend, and a per-provider status block (keychain token vs.
    ChatGPT-session `auth.json` vs. not logged in). Safe to poll.
  - `mandu.brain.login` — `{ provider?: "openai" | "anthropic" }`.
    OpenAI delegates to `npx @openai/codex login` (OpenAI-official
    OAuth). Anthropic runs the Mandu-managed loopback flow. Returns
    `{ ok, exit_code?, auth_file?, note }`. Detects non-TTY environments
    and returns an instruction string instead of hanging.
  - `mandu.brain.logout` — `{ provider?: "openai" | "anthropic" | "all" }`.
    Deletes keychain tokens + per-project consent. Intentionally does
    NOT touch `~/.codex/auth.json` (Codex owns that file); the response
    includes the command to run for full revocation.

  All three tools are thin wrappers over the existing `@mandujs/core`
  APIs (`ChatGPTAuth`, `getCredentialStore`, `resolveBrainAdapter`,
  `AnthropicOAuthAdapter`, `revokeConsent`).

## 0.27.2

### Patch Changes

- Updated dependencies [[`eea2ff9`](https://github.com/konamgil/mandu/commit/eea2ff982cf210d6d5d6a7eaf06a3667de92ca3d)]:
  - @mandujs/core@0.41.0

## 0.27.1

### Patch Changes

- Updated dependencies [[`6ded2af`](https://github.com/konamgil/mandu/commit/6ded2af0bed3eaec90aafa0e0d7b077099d07ecc), [`6ded2af`](https://github.com/konamgil/mandu/commit/6ded2af0bed3eaec90aafa0e0d7b077099d07ecc)]:
  - @mandujs/core@0.40.0
  - @mandujs/skills@0.18.0

## 0.27.0

### Minor Changes

- [`e77b035`](https://github.com/konamgil/mandu/commit/e77b035dd28cc256a596fe5221f781c5609645e9) Thanks [@konamgil](https://github.com/konamgil)! - feat(core,ate,mcp,cli): Phase C — primitives + mutation + RPC + oracle

  Ships ATE v2 Phase C (docs/ate/phase-c-spec.md, 364-line spec):

  - 5 Mandu-specific assertion primitives in @mandujs/core/testing:
    expectContract(strict/loose/drift-tolerant), expectNavigation,
    waitForIsland (data-hydrated polling), assertStreamBoundary
    (<!--$--> marker count + shell budget), expectSemantic
    (agent-delegated, CI non-blocking).
  - 9 contract-semantic mutation operators (remove_required_field,
    narrow_type, widen_enum, flip_nullable, rename_field,
    swap_sibling_type, skip_middleware, early_return,
    bypass_validation). runner writes tmpdir, kills/survives/timeout
    classification. mutationScore + severity report via
    mandu_ate_mutate + mandu_ate_mutation_report.
  - RPC parity: defineRpc extractor emits rpc_procedure nodes,
    context scope "rpc" with dot-notation id, boundary probe works
    automatically on input schemas.
  - Oracle queue: .mandu/ate-oracle-queue.jsonl, mandu_ate_oracle_pending /
    verdict / replay. Semantic judgments deferred to agent session,
    deterministic CI never blocked. promoteVerdicts regresses past
    fails on next run.
  - Prompt catalog +3: island_hydration, streaming_ssr, rpc_procedure.

  Test counts: ate 575 / mcp 220. Typecheck clean across 7 packages.
  ATE v2 core surface complete.

### Patch Changes

- Updated dependencies [[`e77b035`](https://github.com/konamgil/mandu/commit/e77b035dd28cc256a596fe5221f781c5609645e9)]:
  - @mandujs/core@0.39.0
  - @mandujs/ate@0.24.0
  - @mandujs/skills@17.0.0

## 0.25.0

### Minor Changes

- [`0aa24be`](https://github.com/konamgil/mandu/commit/0aa24be35be5db3774881da319fa04bf6dc72bcd) Thanks [@konamgil](https://github.com/konamgil)! - Phase B — boundary probe + memory + impact v2 + coverage

  Ships ATE v2 Phase B (docs/ate/phase-b-spec.md):

  - `mandu_ate_boundary_probe`: Zod contract → deterministic boundary set.
    18 type mappings (string/number/boolean/array/object/enum/union/literal
    plus min/max/email/uuid/regex/int/optional/nullable/nullish) —
    `expectedStatus` derived from contract response schema (400/422 for
    invalid, 200/201 for valid), depth-1 default with max 3,
    category+value dedup.
  - `mandu_ate_recall` + `mandu_ate_remember`: append-only
    `.mandu/ate-memory.jsonl`. 7 event kinds: intent_history,
    rejected_spec, accepted_healing, rejected_healing,
    prompt_version_drift, boundary_gap_filled, coverage_snapshot.
    Substring + token-overlap scoring; auto-rotate at 10 MB to
    `.mandu/ate-memory.<ts>.jsonl.bak`. Auto-record hooks on
    `mandu_ate_save` (intent_history), `applyAutoHeal`
    (accepted_healing), and first-of-day `mandu_ate_context`
    (coverage_snapshot).
  - `mandu_ate_impact` v2: git diff classification (additive / breaking /
    renaming via Levenshtein ≥ 0.8), affected spec/contract resolution,
    suggestion list keyed to re_run / heal / regenerate /
    add_boundary_test. Supports `since: "HEAD~1" | "staged" | "working"`.
    v1 output fields preserved for backwards compatibility.
    `mandu ate watch` CLI (fs.watch + 1 s debounce) streams impact v2 on
    working-tree changes.
  - `mandu_ate_coverage`: route × contract × invariant matrix.
    `withBoundaryCoverage` / `withPartialBoundary` / `withNoBoundary`
    derived from boundary-probe presence in covering specs; invariant
    detection for csrf / rate_limit / session / auth / i18n;
    severity-ranked `topGaps` (high / medium / low).
  - Prompt catalog +3: `property_based.v1`, `contract_shape.v1`,
    `guard_security.v1`. 12+ new `@ate-exemplar:` tags across
    `packages/core/tests/**` and `packages/ate/tests/exemplar-sources/`.
  - `mandu ate memory clear` / `mandu ate memory stats` CLI subcommands.

  Tests: +94 ate (429 → 523) + +10 mcp (194 → 204) + +3 cli.
  `NODE_OPTIONS=--max-old-space-size=8192 bun run typecheck` clean across
  all 7 packages.

### Patch Changes

- Updated dependencies [[`0aa24be`](https://github.com/konamgil/mandu/commit/0aa24be35be5db3774881da319fa04bf6dc72bcd)]:
  - @mandujs/ate@0.22.0

## 0.24.0

### Minor Changes

- [`2013674`](https://github.com/konamgil/mandu/commit/20136745bcc3d5758d7221608e15e24cafb31239) Thanks [@konamgil](https://github.com/konamgil)! - feat(ate,mcp): Phase A.2 — structured diagnostics, flake detection, artifacts, graph freshness

  Ships ATE v2 Phase A.2 per `docs/ate/roadmap-v2-agent-native.md` §7 and the 2026-04-21 senior-grade extension block:

  - `failure.v1` Zod schema + TypeScript type (`FailureV1`) with 8 discriminated kinds: `selector_drift`, `contract_mismatch`, `redirect_unexpected`, `hydration_timeout`, `rate_limit_exceeded`, `csrf_invalid`, `fixture_missing`, `semantic_divergence`. Every failure carries `flakeScore`, `lastPassedAt`, `graphVersion`, and `trace: { path?, screenshot?, dom? }`.
  - `runSpec()` — unified spec runner that auto-detects Playwright vs bun:test from the path, forwards `shard: { current, total }` (Playwright `--shard=c/t`, bun hash partition), captures trace/screenshot/dom artifacts into `.mandu/ate-artifacts/<runId>/` before they can be garbage-collected, and translates raw runner output into deterministic `failure.v1` JSON (Playwright error objects are translated, not pass-through).
  - Deterministic selector-drift auto-heal (`autoHeal`) — similarity = 0.5·text + 0.3·role + 0.2·DOM-proximity. Threshold precedence: explicit arg → `.mandu/config.json` → `MANDU_ATE_AUTO_HEAL_THRESHOLD` env → 0.75 default. Dry-run only; `applyAutoHeal()` is a separate, opt-in call.
  - Flake detector — `.mandu/ate-run-history.jsonl` append-only log, rolling pass/fail transition score over the last `windowSize` runs. Alternating PFPF scores 1.0; pure PPPPP and pure FFFFF both score 0 (broken ≠ flaky). Auto-prune amortized at 10k entries.
  - Artifact store — `.mandu/ate-artifacts/<runId>/`, keep-last-N policy (default 10, override via `MANDU_ATE_ARTIFACT_KEEP`).
  - `graphVersion` freshness signal — `sha256(sorted routeIds + sorted contractIds + extractor version)` stamped on every context response and every failure payload. Agent cache invalidation key.
  - `mandu_ate_run` MCP tool — `{ repoRoot, spec, headed?, trace?, shard? }` → `RunResult` (validated against `failureV1Schema` at the MCP boundary).
  - `mandu_ate_flakes` MCP tool — `{ repoRoot, windowSize?, minScore? }` → `{ flakyTests: Array<{ specPath, flakeScore, lastRuns, lastPassedAt }> }`.

  Resolves #229 (heal step returned empty suggestions — selector-drift now produces ranked deterministic candidates with confidence scores). 28 new tests across ate + mcp, zero runtime dependencies added.

- [`2013674`](https://github.com/konamgil/mandu/commit/20136745bcc3d5758d7221608e15e24cafb31239) Thanks [@konamgil](https://github.com/konamgil)! - feat(ate,mcp,cli): Phase A.3 — prompt catalog v1 + exemplar system

  Ships ATE v2 Phase A.3 per `docs/ate/roadmap-v2-agent-native.md` §7 and the 2026-04-21 extension block.

  - **Prompt catalog** — 3 Markdown prompts in `packages/ate/prompts/`: `filling_unit.v1.md`, `filling_integration.v1.md`, `e2e_playwright.v1.md`. Each under 2000 tokens, English body, Korean intent comments allowed. YAML frontmatter carries `kind`, `version`, `base`, `audience`, `mandu_min`. Every prompt documents MUST-USE primitives, NEVER-DO anti-patterns, the Mandu `data-route-id` / `data-island` / `data-slot` / `data-action` selector convention, 127.0.0.1-over-localhost rule, and a `<!-- EXEMPLAR_SLOT -->` injection point.
  - **`prompt-loader`** — reads `.vN.md` files, parses frontmatter, returns `{frontmatter, body, sha256}` with a stable sha256 cache key. Also accepts un-versioned alias files.
  - **`exemplar-scanner`** — walks `.ts`/`.tsx` with ts-morph, captures the full source of the `test()`/`it()`/`describe()` call following every `@ate-exemplar:` or `@ate-exemplar-anti:` marker. Distinguishes real comment markers from string-literal fixtures + JSDoc examples. Manually curated per §11 decision #2 (no auto-heuristic).
  - **`prompt-composer`** — end-to-end helper that loads a template, selects 2-3 matching positive exemplars + (up to) 1 anti-exemplar, replaces `<!-- EXEMPLAR_SLOT -->` with a formatted Examples / Anti-examples section, and appends a JSON-serialized context block. Returns ready-to-send-to-LLM string + `tokenEstimate`.
  - **`spec-linter`** (ate barrel) — shared lint pass for agent-generated test content: ts-morph syntax parse, banned import typos (e.g. `@mandu/core` → `@mandujs/core`), unknown `@mandujs/*` barrels, unused/unresolved imports, bare `localhost` URLs (blocks — prefer 127.0.0.1 per roadmap §9.2), hand-rolled CSRF cookies when `createTestSession` is available, DB mocks when `createTestDb` is available.
  - **3 new MCP tools** (snake_case per §11 #4):
    - `mandu_ate_prompt` — when `context` is passed, returns the fully composed prompt (template + matched exemplars + serialized context); otherwise returns the raw template + sha256 + an exemplar peek so the agent composes.
    - `mandu_ate_exemplar` — returns the `@ate-exemplar:` tagged tests for a kind, with code + metadata; `includeAnti:true` opt-in for negative examples.
    - `mandu_ate_save` — lint-before-write persister. Runs `spec-linter`; any blocking diagnostic aborts the write with a structured list the agent can address and retry against.
  - **CLI** — new `mandu ate lint-exemplars` subcommand. Scans the repo, flags orphan markers (no following test block), anti-markers missing `reason=`, and unknown kinds. Exits 1 on any problem (CI-friendly). `--json` for machine output.
  - **Prompt goldens** — `packages/ate/tests/prompts/<kind>.golden.md` captures the canonical composer output per kind; re-generate with `UPDATE_GOLDEN=1 bun test`.
  - **Exemplar tagging sprint** — 18 positive + 2 anti-exemplars tagged across core filling tests, core server integration tests, and the demo auth-starter E2E suite.

  35 new tests across `@mandujs/ate`, `@mandujs/mcp`, and `@mandujs/cli`. Typecheck clean across all 7 packages. No new runtime dependencies (ts-morph + zod already present).

### Patch Changes

- Updated dependencies [[`2013674`](https://github.com/konamgil/mandu/commit/20136745bcc3d5758d7221608e15e24cafb31239), [`2013674`](https://github.com/konamgil/mandu/commit/20136745bcc3d5758d7221608e15e24cafb31239)]:
  - @mandujs/ate@0.21.0

## 0.23.0

### Minor Changes

- [`81b4ff7`](https://github.com/konamgil/mandu/commit/81b4ff7adfbba4daeb070fdc6ff41a2e851c53fd) Thanks [@konamgil](https://github.com/konamgil)! - feat(ate,mcp): Phase A.1 — `mandu_ate_context` + 5-kind extractor expansion

  First deliverable of the agent-native ATE v2 roadmap
  (`docs/ate/roadmap-v2-agent-native.md` §7 Phase A.1).

  **ATE extractor** now scans seven node kinds (was route-only): `route`,
  `filling`, `slot`, `island`, `action`, `form`, `modal`. `InteractionNode`
  stays backwards compatible — existing route-only consumers keep working.
  Also ingests `generateStaticParams` array literals statically (for the
  Phase B boundary probe) and surfaces contract `examples` from
  `.contract.ts` files.

  **New `mandu_ate_context` MCP tool** (`scope: project | route | filling
| contract`, optional `id` / `route` arg). Returns a single JSON blob
  containing route metadata + contract + middleware chain + guard preset

  - suggested `[data-route-id]` selectors + fixture recommendations +
    existing specs + related routes. This is the context an agent reads
    _before_ writing a test. Snake_case name per roadmap §11 decision 4.

  **Existing-spec indexer** (`spec-indexer.ts`) fast-globs
  `tests/**/*.spec.ts` + `packages/**/tests/**/*.test.ts`, classifies each
  file as `user-written` vs `ate-generated`, resolves coverage targets via
  `@ate-covers` comments OR static import resolution, and attaches
  last-run status from `.mandu/ate-last-run.json` when present.

  Acceptance: integration test loads `demo/auth-starter/` and asserts the
  returned context contains the signup route, csrf + session middleware,
  recommended `createTestSession` + `createTestDb` + `testFilling`
  fixtures, `[data-route-id=api-signup]` selector, and the UI entry-point
  sibling.

### Patch Changes

- Updated dependencies [[`81b4ff7`](https://github.com/konamgil/mandu/commit/81b4ff7adfbba4daeb070fdc6ff41a2e851c53fd)]:
  - @mandujs/ate@0.20.0

## 0.22.4

### Patch Changes

- Updated dependencies [[`927544c`](https://github.com/konamgil/mandu/commit/927544c265a0eceff9143e5e5991d5365208ea85), [`8e53ca0`](https://github.com/konamgil/mandu/commit/8e53ca007cd588ce3cba0866222f5eb1982d01bd)]:
  - @mandujs/ate@0.19.2
  - @mandujs/core@0.37.0
  - @mandujs/skills@16.0.0

## 0.22.3

### Patch Changes

- Updated dependencies [[`88d597a`](https://github.com/konamgil/mandu/commit/88d597ad50d5ac219e68f458e746f4f649de2c50)]:
  - @mandujs/core@0.36.0
  - @mandujs/skills@15.0.0

## 0.22.2

### Patch Changes

- Updated dependencies [[`5c9bac1`](https://github.com/konamgil/mandu/commit/5c9bac1afd3d769ec5889ec5ac65b6d587ff9f51)]:
  - @mandujs/core@0.35.0
  - @mandujs/skills@14.0.0

## 0.22.1

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.34.0
  - @mandujs/skills@13.0.0

## 0.22.0

### Minor Changes

- Phase 18 Wave E6 + #214/#215.

  **π Guard dependency graph** — `mandu guard --graph` → `.mandu/guard/graph.html` (self-contained SVG, dark theme, click-to-drill, XSS-safe).

  **σ Test convergence** — `@mandujs/core/testing/reporter` (human/JSON/JUnit/lcov formats), `--reporter` CLI flag, per-metric coverage thresholds enforcement, unified watch-mode UX.

  **τ Plugin API 강화** — 7 new hook types (`onRouteRegistered`, `onManifestBuilt`, `definePrerenderHook`, `defineBundlerPlugin`, `defineMiddlewareChain`, `defineTestTransform`, `onBundleComplete`) + `definePlugin()` helper + 3 example plugins.

  **#214 dynamicParams route guard** — `export const dynamicParams = false` forces 404 on params outside `generateStaticParams` result (Next.js parity).

  **#215 diagnose 보강** — 5 new checks (`manifest_freshness`, `prerender_pollution`, `cloneelement_warnings`, `dev_artifacts_in_prod`, `package_export_gaps`) + new `mandu diagnose` CLI + MCP unified shape.

  Quality: 7 packages typecheck clean, +195 regression tests, zero new deps.

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.33.0
  - @mandujs/skills@12.0.0

## 0.21.1

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.32.0
  - @mandujs/skills@11.0.0

## 0.21.0

### Minor Changes

- Phase 18 Wave E3+E4 — Mandu 차별화 레이어 완성.

  **ι AI refactor MCP tools** (`@mandujs/mcp`):

  - `mandu.refactor.rewrite_generated_barrel` — `__generated__/*` → `getGenerated()` + `GeneratedRegistry` augmentation
  - `mandu.refactor.migrate_route_conventions` — 인라인 Suspense/ErrorBoundary/NotFound → per-route convention files
  - `mandu.refactor.extract_contract` — 인라인 Zod 스키마 → `contract/<group>.contract.ts`

  **κ Typed RPC** (`@mandujs/core`):

  - `defineRpc({ method: { input, output, handler } })` + `createRpcClient<typeof rpc>()` Proxy 기반 end-to-end type inference. Zod 검증. tRPC 의존 없음.

  **λ Bun.cron scheduler** (`@mandujs/core` + `@mandujs/cli`):

  - `defineCron({ name, schedule, timezone, runOn, handler })` Bun.cron 기반
  - `mandu build --target=workers` 시 `[triggers] crons = [...]` 자동 emission
  - Cron 표현식 + timezone Intl 검증

  Quality: 7 packages typecheck clean, +132 regression tests, zero new
  runtime deps.

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.31.0
  - @mandujs/skills@10.0.0

## 0.20.7

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.30.0
  - @mandujs/skills@9.0.0

## 0.20.3

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.29.0
  - @mandujs/skills@6.0.0

## 0.20.2

### Patch Changes

- Wave D — 8 GitHub issues + Phase 17 memory/observability:

  - **#193 (BREAKING)** — SPA navigation is opt-out by default. Plain
    `<a href="/about">` now triggers client-side nav with View
    Transitions. Opt-out per link: `data-no-spa`. Opt-out global:
    `mandu.config.ts` `spa: false`. Legacy `data-mandu-link` still works.

  - **#194** — `@mandujs/core` exports map exposes `./kitchen` so
    `@mandujs/mcp` can import `computeAgentStats`.

  - **#195** — `mandu dev` prints a synchronous boot banner before any
    `await`, so a hang is always observable. `MANDU_DEBUG_BOOT=1` emits
    a phase trace.

  - **#196** — `mandu dev` auto-discovers and runs `scripts/prebuild-*.
{ts,tsx,js,mjs}` before serving. In watch mode, `content/` changes
    re-execute prebuild (500ms debounced) and broadcast HMR reload.
    Opt-out: `dev.autoPrebuild: false`.

  - **#197** — `@mandujs/skills` now writes every skill as
    `.claude/skills/<name>/SKILL.md` (Claude Code spec). All three
    installer paths (dev, CLI binary mode, per-project generator)
    corrected.

  - **#198** — SSR resolves `async function` components. `export default
async function Page()` / async layouts / async generateMetadata work.
    4 callsites pre-resolve via `resolveAsyncElement()`.

  - **#199 (MVP)** — `@mandujs/core/content`: `defineCollection`,
    frontmatter parser (no new runtime deps), `slugFromPath`,
    `generateSidebar`, `generateLLMSTxt`, content-types.d.ts emitter.
    Legacy `defineCollection({ loader })` preserved.

  - **#200** — runtime registry: `getGenerated`, `getManifest`,
    `registerManifest` at `@mandujs/core/runtime`. Guard
    `INVALID_GENERATED_IMPORT` message now points at
    `mandujs.com/docs/architect/generated-access`.

  - **Phase 17** — bounded LRU (patternCache/fetchCache/perFileTimers),
    `/_mandu/heap` + `/_mandu/metrics` endpoints (dev auto-on, prod
    gated), MCP heap heartbeat, long-run smoke harness.

  Quality: 6 packages typecheck clean, 200+ new regression tests, zero
  new runtime deps.

- Updated dependencies []:
  - @mandujs/core@0.25.0
  - @mandujs/skills@5.0.0

## 0.20.1

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.24.0
  - @mandujs/ate@0.19.1
  - @mandujs/skills@4.0.0

## 0.14.0

### Minor Changes

- ATE Production Release v0.16.0

  ## 🎉 Major Features

  ### New Package: @mandujs/ate

  - **Automation Test Engine** - Complete E2E testing automation pipeline
  - Extract → Generate → Run → Report → Heal workflow
  - 195 tests, 100% pass rate

  ### ATE Core Features

  - **Trace Parser & Auto-Healing**: Playwright trace 분석 및 자동 복구
  - **Import Dependency Graph**: TypeScript 의존성 분석 (ts-morph 기반)
  - **Domain-Aware Assertions**: 5가지 도메인 자동 감지 (ecommerce, blog, dashboard, auth, generic)
  - **Selector Fallback System**: 4단계 fallback chain (mandu-id → text → class → role → xpath)
  - **Impact Analysis**: Git diff 기반 subset 테스트 자동 선택

  ### Performance Optimizations

  - **ts-morph Lazy Loading**: Dynamic import로 초기 로드 70% 감소
  - **Tree-shaking**: sideEffects: false 설정
  - **Bundle Size**: 최적화 완료

  ### Documentation

  - 2,243 lines 완전한 문서화
  - README.md (1,034 lines)
  - architecture.md (778 lines)
  - 8개 사용 예제

  ### Testing

  - 195 tests / 503 assertions
  - 13개 테스트 파일
  - 단위/통합 테스트 완비

  ### Error Handling

  - ATEFileError 커스텀 에러 클래스
  - 모든 file I/O에 try-catch
  - Graceful degradation
  - 한국어 에러 메시지

  ## 🔧 MCP Integration

  - 6개 ATE 도구 추가 (mandu.ate.\*)
  - extract, generate, run, report, heal, impact

  ## 📦 Breaking Changes

  None - 모든 기존 API 유지

  ## 🙏 Credits

  Developed by ate-production-team:

  - heal-expert: Trace parser, Error handling
  - impact-expert: Dependency graph
  - oracle-expert: Oracle L1 assertions
  - selector-expert: Selector fallback map
  - doc-expert: Documentation, Testing
  - bundle-optimizer: Performance optimization

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.14.0
  - @mandujs/ate@0.2.0

## 0.13.0

### Minor Changes

- feat: manifest를 generated artifact로 전환 (Option D)

  - `spec/routes.manifest.json` → `.mandu/routes.manifest.json` (generated artifact)
  - `spec/spec.lock.json` → `.mandu/spec.lock.json`
  - `app/` (FS Routes)가 유일한 라우트 소스
  - legacy merge 로직 제거, auto-linking 추가
  - MCP tools FS Routes 기반으로 재작성

### Patch Changes

- Updated dependencies []:
  - @mandujs/core@0.13.0

## 0.12.3

### Patch Changes

- docs: mention `.claude.json` as a valid MCP configuration location

## 0.12.2

### Patch Changes

- fix: publish 스크립트를 bun publish로 변경하여 workspace:\* 의존성 자동 변환

- Updated dependencies []:
  - @mandujs/core@0.12.2

## 0.12.1

### Patch Changes

- chore: change license from MIT to MPL-2.0 and fix workspace dependency

- Updated dependencies []:
  - @mandujs/core@0.12.1
