import { isStateLoaded } from "@zthun/helpful-react";

import type { IZAsyncData } from "./async-data.js";

/**
 * Renders a successful asynchronous result and passes its data to the child function.
 *
 * @param props -
 *        The asynchronous result and child function.
 * @returns
 *        The child content for this state, or `null` otherwise.
 */
export function ZAsyncDataLoaded<T = unknown>(props: IZAsyncData<T>) {
  const { children, value } = props;

  return isStateLoaded(value) ? children(value) : null;
}
