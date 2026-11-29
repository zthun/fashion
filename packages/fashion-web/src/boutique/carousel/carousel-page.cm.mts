import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZCarouselComponentModel,
  ZChoiceComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates controls and rendered output on the carousel demo page.
 */
export class ZCarouselPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZCarouselPage-root";

  /**
   * Finds the demo carousel.
   */
  public carousel(): Promise<ZCarouselComponentModel> {
    return ZCircusBy.first(this.driver, ZCarouselComponentModel);
  }

  /**
   * Finds the orientation control.
   */
  public orientation(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "orientation");
  }

  /**
   * Finds the item count control.
   */
  public count(): Promise<ZChoiceComponentModel> {
    return ZCircusBy.first(this.driver, ZChoiceComponentModel, "count");
  }

  /**
   * Finds the active index control.
   */
  public async index(): Promise<number> {
    const index = await this.driver.select(".ZCarouselPage-index");
    const text = await index.text();
    return +text;
  }
}
