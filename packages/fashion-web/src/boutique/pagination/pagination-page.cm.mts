import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZBooleanComponentModel,
  ZChoiceComponentModel,
  ZPaginationComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates controls and rendered output on the pagination demo page.
 */
export class ZPaginationPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZPaginationPage-root";

  /**
   * Finds the pagination view.
   */
  public pagination(): Promise<ZPaginationComponentModel> {
    return ZCircusBy.first(this.driver, ZPaginationComponentModel);
  }

  /**
   * Finds the error setting.
   */
  public error(): Promise<ZBooleanComponentModel> {
    return ZCircusBy.first(this.driver, ZBooleanComponentModel, "error");
  }

  /**
   * Finds the page size options control.
   */
  public sizes(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "sizes");
  }
}
