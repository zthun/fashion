import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZBooleanComponentModel,
  ZBubbleComponentModel,
  ZChoiceComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates controls and rendered output on the bubble demo page.
 */
export class ZBubblePageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZBubblePage-root";

  /**
   * Finds the demo bubble.
   */
  public bubble(): Promise<ZBubbleComponentModel> {
    return ZCircusBy.first(this.driver, ZBubbleComponentModel);
  }

  /**
   * Finds the clickable setting.
   */
  public clickable(): Promise<ZBooleanComponentModel> {
    return ZCircusBy.first(this.driver, ZBooleanComponentModel, "clickable");
  }

  /**
   * Finds the color scheme control.
   */
  public fashion(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "fashion");
  }

  /**
   * Finds the border width control.
   */
  public borderWidth(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "border-width");
  }

  /**
   * Reads the displayed click count.
   */
  public async clicks(): Promise<number> {
    const clicks = await this.driver.select(".ZBubblePage-click-count");
    const text = await clicks.text();
    return +text;
  }
}
