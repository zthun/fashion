import type { IZMetadata } from "@zthun/helpful-query";
import type { ReactNode } from "react";

import type { IZFormState } from "./form-state.mjs";

/**
 * Renders a form control for field metadata and the current draft.
 */
export interface IZFormFieldRender {
  /**
   * Creates the content for a form field.
   *
   * @param state -
   *        The committed value and editable form draft.
   * @param meta -
   *        The metadata describing the field.
   * @returns
   *        The field content or `null` when there is no editor to display.
   */
  render(state: IZFormState, meta: IZMetadata): ReactNode;
}
