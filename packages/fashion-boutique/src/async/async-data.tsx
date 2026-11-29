import type { ZAsyncDataState } from "@zthun/helpful-react";
import type { ReactNode } from "react";

import type { IZComponentValueReadonly } from "../component/component-value.mjs";

/**
 * Props for rendering one state of an asynchronous result.
 */
export interface IZAsyncData<T, C = T> extends Required<
  IZComponentValueReadonly<ZAsyncDataState<T>>
> {
  /**
   * Receives the value associated with the state that is being rendered.
   */
  children: (e: C) => ReactNode;
}
