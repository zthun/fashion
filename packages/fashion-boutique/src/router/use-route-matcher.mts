import { useCallback } from "react";

import { useLocation } from "./router-dom.mjs";

/**
 * How the match comparison should work.
 */
export enum ZRouteMatchStrategy {
  /**
   * Pathname must match path exactly.
   */
  Exact = "exact",
  /**
   * Pathname must start with path.
   */
  StartsWith = "starts-with",
}

/**
 * Options for route matching.
 */
export interface IZRouteMatchOptions {
  /**
   * The comparison strategy. Defaults to `ZRouteMatchStrategy.StartsWith`.
   */
  strategy?: ZRouteMatchStrategy;
}

/**
 * Matches the router pathname against a list of paths.
 *
 * Matching ignores case and empty segments created by leading, trailing, or
 * repeated slashes. Prefix matching compares the normalized strings directly.
 *
 * @returns
 *        A function that takes a list of paths and optional match options.
 *        The function defaults to prefix matching and keeps its identity until
 *        the pathname changes.
 */
export function useRouteMatcher() {
  const { pathname } = useLocation();

  return useCallback(
    (paths: string[], options: IZRouteMatchOptions = {}) => {
      const { strategy = ZRouteMatchStrategy.StartsWith } = options;

      const _path = paths.map((path) =>
        path
          .split("/")
          .filter((x) => !!x)
          .join("/")
          .toUpperCase(),
      );

      const _pathname = pathname
        .split("/")
        .filter((x) => !!x)
        .join("/")
        .toUpperCase();

      return _path.some((p) =>
        strategy === ZRouteMatchStrategy.Exact
          ? _pathname === p
          : _pathname.startsWith(p),
      );
    },
    [pathname],
  );
}
