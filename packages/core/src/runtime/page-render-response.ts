import React from "react";
import type { BundleManifest } from "../bundler/types";
import type { HydrationConfig } from "../spec/schema";
import type { CookieManager } from "../filling/context";
import { renderSSR, renderStreamingResponse, resolveAsyncElement } from "./ssr";
import { scopeClientAssetUrl } from "../bundler/generation";
import type { InlineClientHydrationTarget } from "./legacy-hydration";
export type { InlineClientHydrationTarget } from "./legacy-hydration";

export interface PageRenderResponseOptions {
  app: React.ReactElement;
  useStreaming: boolean;
  title: string;
  headTags: string;
  isDev: boolean;
  hmrPort?: number;
  routeId: string;
  routePattern: string;
  layoutChain?: string[];
  hydration?: HydrationConfig;
  bundleManifest?: BundleManifest;
  loaderData: unknown;
  cssPath?: string | false;
  transitions?: boolean;
  prefetch?: boolean;
  spa?: boolean;
  devtools?: boolean;
  islandPreWrapped?: boolean;
  inlineClientHydration?: InlineClientHydrationTarget;
  cookies?: CookieManager;
}

export async function renderPageResponse(
  options: PageRenderResponseOptions
): Promise<Response> {
  const { app, cookies, inlineClientHydration: target } = options;
  let response: Response;
  if (options.useStreaming) {
    response = await renderStreamingPageResponse(app, options);
  } else if (target) {
    const { resolveAndWrapInlineClientHydration } = await import("./legacy-hydration");
    const resolved = await resolveAndWrapInlineClientHydration(app, {
      ...target,
      src: scopeClientAssetUrl(target.src, options.bundleManifest?.generationId),
    });
    response = renderNonStreamingPageResponse(resolved.node as React.ReactElement, {
      ...options,
      islandPreWrapped: options.islandPreWrapped || resolved.didWrap,
    });
  } else {
    response = renderNonStreamingPageResponse(await resolveAsyncElement(app) as React.ReactElement, options);
  }
  return cookies ? cookies.applyToResponse(response) : response;
}

async function renderStreamingPageResponse(
  app: React.ReactElement,
  options: PageRenderResponseOptions
): Promise<Response> {
  return renderStreamingResponse(app, {
    title: options.title,
    headTags: options.headTags,
    isDev: options.isDev,
    hmrPort: options.hmrPort,
    routeId: options.routeId,
    routePattern: options.routePattern,
    layoutChain: options.layoutChain,
    hydration: options.hydration,
    bundleManifest: options.bundleManifest,
    criticalData: options.loaderData as Record<string, unknown> | undefined,
    enableClientRouter: true,
    cssPath: options.cssPath,
    islandPreWrapped: !!options.islandPreWrapped,
    transitions: options.transitions,
    prefetch: options.prefetch,
    spa: options.spa,
    devtools: options.devtools,
    onShellReady: () => {
      if (options.isDev) {
        console.log(`[Mandu Streaming] Shell ready: ${options.routeId}`);
      }
    },
    onMetrics: (metrics) => {
      if (options.isDev) {
        console.log(`[Mandu Streaming] Metrics for ${options.routeId}:`, {
          shellReadyTime: `${metrics.shellReadyTime}ms`,
          allReadyTime: `${metrics.allReadyTime}ms`,
          hasError: metrics.hasError,
        });
      }
    },
  });
}

function renderNonStreamingPageResponse(
  app: React.ReactElement,
  options: PageRenderResponseOptions
): Response {
  return renderSSR(app, {
    title: options.title,
    headTags: options.headTags,
    isDev: options.isDev,
    hmrPort: options.hmrPort,
    routeId: options.routeId,
    hydration: options.hydration,
    bundleManifest: options.bundleManifest,
    serverData: options.loaderData,
    enableClientRouter: true,
    routePattern: options.routePattern,
    cssPath: options.cssPath,
    islandPreWrapped: !!options.islandPreWrapped,
    transitions: options.transitions,
    prefetch: options.prefetch,
    spa: options.spa,
    devtools: options.devtools,
    layoutChain: options.layoutChain,
  });
}
