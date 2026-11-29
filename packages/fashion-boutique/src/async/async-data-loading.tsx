import { isStateLoading } from "@zthun/helpful-react";

import type { IZAsyncData } from "./async-data.js";

/**
 * Renders a pending asynchronous result and passes its loading marker to the child function.
 *
 * @param props -
 *        The asynchronous result and child function.
 * @returns
 *        The child content for this state, or `null` otherwise.
 */
export function ZAsyncDataLoading<T = unknown>(props: IZAsyncData<T, symbol>) {
  const { children, value } = props;

  return isStateLoading(value) ? children(value) : null;
}
