import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZAlertComponentModel,
  ZBooleanComponentModel,
  ZChoiceComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates controls and rendered output on the alert demo page.
 */
export class ZAlertPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZAlertPage-root";

  /**
   * Finds the demo alert.
   */
  public alert(): Promise<ZAlertComponentModel> {
    return ZCircusBy.first(this.driver, ZAlertComponentModel);
  }

  /**
   * Finds the alert heading control.
   */
  public header(): Promise<ZBooleanComponentModel> {
    return ZCircusBy.first(this.driver, ZBooleanComponentModel, "header");
  }

  /**
   * Finds the avatar control.
   */
  public avatar(): Promise<ZBooleanComponentModel> {
    return ZCircusBy.first(this.driver, ZBooleanComponentModel, "avatar");
  }

  /**
   * Finds the color scheme control.
   */
  public fashion(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "fashion");
  }
}
