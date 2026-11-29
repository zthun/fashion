import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZButtonComponentModel,
  ZDialogComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates controls and rendered output on the popup demo page.
 */
export class ZPopupPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZPopupPage-root";

  /**
   * Finds the control that opens the popup.
   */
  public open(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel, "open-popup");
  }

  /**
   * Finds the control that closes the popup.
   */
  public close(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel, "close-popup");
  }

  /**
   * Finds the demo popup.
   */
  public popup(): Promise<ZDialogComponentModel> {
    return ZCircusBy.first(this.driver, ZDialogComponentModel);
  }
}
