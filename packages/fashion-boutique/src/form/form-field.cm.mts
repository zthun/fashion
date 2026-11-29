import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZBooleanComponentModel } from "../index.mjs";
import { ZTextComponentModel } from "../text/text.cm.mjs";

/**
 * Locates the editor rendered for a form field in component tests.
 */
export class ZFormFieldComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZFormField-root";

  /**
   * Finds the field's text editor.
   */
  public text(): Promise<ZTextComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZTextComponentModel);
  }

  /**
   * Finds the field's boolean editor.
   */
  public boolean(): Promise<ZBooleanComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZBooleanComponentModel);
  }
}
