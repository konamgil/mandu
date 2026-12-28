// Compatibility only. Compiler-owned boundaries and route hydration do not
// need to import a client component or inspect React elements at runtime.
import path from "node:path";
import React from "react";
import type { HydrationConfig } from "../spec/schema";
import { serializeProps } from "../client/serialize";
import { escapeJsonForInlineScript } from "./escape";

export interface InlineClientHydrationTarget {
  routeId: string;
  src: string;
  priority: NonNullable<HydrationConfig["priority"]>;
  component: unknown;
  /**
   * Compatibility path for pre-F42 route-level client modules where the
   * client component is hidden behind a server wrapper. Disabled by default
   * because it invokes user function components outside React's renderer.
   */
  legacyRuntimeScan?: boolean;
  sourceFile?: string;
}

export async function resolveInlineClientHydrationTarget(
  route: {
    id: string;
    componentModule?: string;
    clientModule?: string;
    clientExportName?: string;
    hydration?: HydrationConfig;
    boundaries?: unknown[];
  },
  rootDir: string,
  src: string,
): Promise<InlineClientHydrationTarget | undefined> {
  if (!route.clientModule || !src) {
    return undefined;
  }
  if (route.boundaries && route.boundaries.length > 0) {
    return undefined;
  }

  try {
    const module = await import(path.join(rootDir, route.clientModule));
    const component = resolveInlineClientHydrationComponent(module, route);

    if (!component) return undefined;

    return {
      routeId: route.id,
      src,
      priority: route.hydration?.priority ?? "visible",
      component,
      legacyRuntimeScan: true,
      sourceFile: route.componentModule ?? route.clientModule,
    };
  } catch (error) {
    console.warn(
      `[Mandu] Failed to resolve inline client hydration target for "${route.id}":`,
      error,
    );
    return undefined;
  }
}

function resolveInlineClientHydrationComponent(
  module: Record<string, unknown>,
  route: { id: string; clientModule?: string; clientExportName?: string },
): unknown {
  if (module.default) return module.default;

  const candidates = [
    route.clientExportName && route.clientExportName !== "default" ? route.clientExportName : undefined,
    inferInlineClientExportNameFromPath(route.clientModule),
    inferInlineClientExportNameFromRouteId(route.id),
  ].filter((candidate, index, values): candidate is string =>
    !!candidate && values.indexOf(candidate) === index
  );

  for (const candidate of candidates) {
    if (module[candidate]) return module[candidate];
  }

  const runtimeExports = Object.keys(module).filter((name) => name !== "__esModule");
  return runtimeExports.length === 1 ? module[runtimeExports[0]] : undefined;
}

function inferInlineClientExportNameFromPath(clientModulePath: string | undefined): string | undefined {
  if (!clientModulePath) return undefined;
  const basename = path.basename(clientModulePath).replace(/\.[cm]?[jt]sx?$/, "");
  const withoutClientSuffix = basename.replace(/\.(client|island)$/, "");
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(withoutClientSuffix)
    ? withoutClientSuffix
    : undefined;
}

function inferInlineClientExportNameFromRouteId(routeId: string): string | undefined {
  const pascal = routeId
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(pascal) ? pascal : undefined;
}

export async function resolveAndWrapInlineClientHydration(
  node: React.ReactNode,
  target: InlineClientHydrationTarget,
  counter = { value: 0 },
): Promise<{ node: React.ReactNode; didWrap: boolean }> {
  if (node == null || typeof node !== "object") {
    return { node, didWrap: false };
  }

  if (Array.isArray(node)) {
    let didWrap = false;
    const children: React.ReactNode[] = [];
    for (const child of node) {
      const result = await resolveAndWrapInlineClientHydration(child, target, counter);
      didWrap = didWrap || result.didWrap;
      children.push(result.node);
    }
    return { node: children, didWrap };
  }

  if (!React.isValidElement(node)) {
    return { node, didWrap: false };
  }

  const element = node as React.ReactElement<Record<string, unknown>>;
  const type = element.type;

  if (type === target.component) {
    const id = `${target.routeId}--${counter.value++}`;
    const props = element.props ?? {};
    const serializedProps = serializeProps(props);
    return {
      node: React.createElement(
        React.Fragment,
        null,
        React.createElement(
          "div",
          {
            "data-mandu-island": id,
            "data-mandu-src": target.src,
            "data-mandu-priority": target.priority,
            "data-hydrate": priorityToHydrate(target.priority),
            "data-props": serializedProps,
            style: { display: "contents" },
          },
          element,
        ),
        React.createElement("script", {
          type: "application/json",
          "data-mandu-props": id,
          dangerouslySetInnerHTML: {
            __html: escapeJsonForInlineScript(serializedProps),
          },
        }),
      ),
      didWrap: true,
    };
  }

  if (target.legacyRuntimeScan && typeof type === "function" && !isClassComponent(type)) {
    warnLegacyRuntimePartialScan(target);
    const rendered = await renderFunctionComponentForInlineHydration(
      type,
      element.props ?? {},
    );
    if (rendered.ok) {
      return resolveAndWrapInlineClientHydration(rendered.node, target, counter);
    }
  }

  const props = element.props;
  const rawChildren = props?.children as React.ReactNode | undefined;
  if (rawChildren === undefined) {
    return { node: element, didWrap: false };
  }

  const resolvedChildren = await resolveAndWrapInlineClientHydration(rawChildren, target, counter);
  if (!resolvedChildren.didWrap && resolvedChildren.node === rawChildren) {
    return { node: element, didWrap: false };
  }

  const cloned = Array.isArray(resolvedChildren.node)
    ? React.cloneElement(element, undefined, ...resolvedChildren.node)
    : React.cloneElement(element, undefined, resolvedChildren.node);
  return { node: cloned, didWrap: resolvedChildren.didWrap };
}

const warnedLegacyRuntimePartialScanRoutes = new Set<string>();

function warnLegacyRuntimePartialScan(target: InlineClientHydrationTarget): void {
  if (warnedLegacyRuntimePartialScanRoutes.has(target.routeId)) return;
  warnedLegacyRuntimePartialScanRoutes.add(target.routeId);

  const file = target.sourceFile ? ` file="${target.sourceFile}"` : "";
  console.warn(
    `[MANDU_LEGACY_RUNTIME_PARTIAL_SCAN] route="${target.routeId}"${file}: ` +
    "runtime client component discovery is running under the compatibility flag. " +
    "Migrate this route to compiler-owned client boundaries so SSR does not invoke user components during discovery.",
  );
}

function isAsyncFunctionComponent(type: Function): boolean {
  return !type.prototype?.isReactComponent &&
    (type as { constructor?: { name?: string } }).constructor?.name === "AsyncFunction";
}

function isClassComponent(type: Function): boolean {
  return !!type.prototype?.isReactComponent;
}

async function renderFunctionComponentForInlineHydration(
  type: Function,
  props: Record<string, unknown>,
): Promise<{ ok: true; node: React.ReactNode } | { ok: false }> {
  const render = type as (props: Record<string, unknown>) => React.ReactNode | Promise<React.ReactNode>;
  if (isAsyncFunctionComponent(type)) {
    return { ok: true, node: await render(props) };
  }

  if (functionComponentLooksHookDependent(type)) {
    return { ok: false };
  }

  try {
    return { ok: true, node: await render(props) };
  } catch {
    return { ok: false };
  }
}

function functionComponentLooksHookDependent(type: Function): boolean {
  let source = "";
  try {
    source = Function.prototype.toString.call(type);
  } catch {
    return true;
  }

  return /\bReact\.use[A-Za-z0-9_$]*\s*\(/.test(source) ||
    /\buse[A-Z][A-Za-z0-9_$]*\s*\(/.test(source);
}

function priorityToHydrate(priority: InlineClientHydrationTarget["priority"]): string {
  return priority === "immediate" ? "load" : priority;
}
