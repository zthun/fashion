import { isStateErrored } from "@zthun/helpful-react";

import type { IZAsyncData } from "./async-data.js";

/**
 * Renders a failed asynchronous result and passes its error to the child function.
 *
 * @param props -
 *        The asynchronous result and child function.
 * @returns
 *        The child content for this state, or `null` otherwise.
 */
export function ZAsyncDataError<T = unknown>(props: IZAsyncData<T, Error>) {
  const { children, value } = props;

  return isStateErrored(value) ? children(value) : null;
}
