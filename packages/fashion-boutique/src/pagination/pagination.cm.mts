import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZBoxComponentModel } from "../box/box.cm.mjs";
import { ZChoiceComponentModel } from "../choice/choice.cm.mjs";
import { ZNumberComponentModel } from "../number/number.cm.mjs";
import { ZSuspenseComponentModel } from "../suspense/suspense.cm.mjs";

/**
 * Locates the loading state, error message, and controls of a pagination view.
 */
export class ZPaginationComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZPagination-root";

  /**
   * Finds the loading indicator.
   */
  public loader(): Promise<ZSuspenseComponentModel> {
    return ZCircusBy.first(this.driver, ZSuspenseComponentModel);
  }

  /**
   * Finds the error content shown when the count request fails.
   */
  public error(): Promise<ZBoxComponentModel> {
    return ZCircusBy.first(this.driver, ZBoxComponentModel, "error");
  }

  /**
   * Finds the page number control.
   */
  public page(): Promise<ZNumberComponentModel> {
    return ZCircusBy.first(this.driver, ZNumberComponentModel, "page");
  }

  /**
   * Finds the page size control.
   */
  public size(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "size");
  }
}
