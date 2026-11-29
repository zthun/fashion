import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZBooleanComponentModel,
  ZButtonComponentModel,
  ZChoiceComponentModel,
  ZDialogComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates controls and rendered output on the modal demo page.
 */
export class ZModalPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZModalPage-root";

  /**
   * Finds the button that opens the modal.
   */
  public openButton(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel, "open-modal");
  }

  /**
   * Finds the demo modal.
   */
  public async modal(): Promise<ZDialogComponentModel> {
    return ZCircusBy.first(this.driver, ZDialogComponentModel, "modal");
  }

  /**
   * Opens the demo modal.
   */
  public async openModal(): Promise<ZDialogComponentModel> {
    const button = await this.openButton();
    await button.click();
    const modal = await this.modal();
    await modal.waitForOpen();
    return modal;
  }

  /**
   * Finds the color scheme control.
   */
  public fashion(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "fashion");
  }

  /**
   * Finds the header control.
   */
  public header(): Promise<ZBooleanComponentModel> {
    return ZCircusBy.first(this.driver, ZBooleanComponentModel, "header");
  }

  /**
   * Finds the footer control.
   */
  public footer(): Promise<ZBooleanComponentModel> {
    return ZCircusBy.first(this.driver, ZBooleanComponentModel, "footer");
  }
}
