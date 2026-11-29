import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZButtonComponentModel } from "../button/button.cm.mjs";

/**
 * Locates the underlying button for a form action in component tests.
 */
export class ZFormButtonComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZFormButton-root";

  /**
   * Finds the button that triggers the form action.
   */
  public underlying(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel);
  }
}
