import type { ReactNode } from "react";

import type { IZFormFieldRender } from "./form-field-render.mjs";

/**
 * Returns empty content for metadata without a supported control.
 */
export class ZFormFieldRenderNothing implements IZFormFieldRender {
  /**
   * {@inheritDoc IZFormFieldRender.render}
   */
  public render(): ReactNode {
    return null;
  }
}
