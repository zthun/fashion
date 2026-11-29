import type { DOMAttributes } from "react";

/**
 * Props for forwarding DOM attributes and event handlers to a component element.
 */
export interface IZComponentDomEvents<T> extends Omit<
  DOMAttributes<T>,
  "children" | "dangerouslySetInnerHTML"
> {}
