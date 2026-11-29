import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZChoiceComponentModel,
  ZTypographyComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Represents the component model for the typography page.
 */
export class ZTypographyPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZTypographyPage-root";

  /**
   * Finds the paragraph typography sample.
   */
  public paragraph(): Promise<ZTypographyComponentModel> {
    return ZCircusBy.first(this.driver, ZTypographyComponentModel, "paragraph");
  }

  /**
   * Gets the fashion drop down.
   *
   * @returns
   *        The fashion drop down.
   */
  public fashion(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "fashion");
  }
}
