import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZOrientation } from "@zthun/helpful-fn";

import { ZButtonComponentModel } from "../button/button.cm.mjs";

/**
 * Inspects the active carousel item and locates the navigation controls.
 */
export class ZCarouselComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZCarousel-root";

  /**
   * Reads the orientation, defaulting to horizontal when the attribute is absent.
   */
  public async orientation(): Promise<ZOrientation> {
    return this.driver.attribute("data-orientation", ZOrientation.Horizontal);
  }

  /**
   * Reads the zero-based index of the active item.
   */
  public async index(): Promise<number> {
    const index = await this.driver.attribute("data-index", "0");
    return +index;
  }

  /**
   * Reads the number of items.
   */
  public async count(): Promise<number> {
    const count = await this.driver.attribute("data-count", "0");
    return +count;
  }

  /**
   * Finds the active content region.
   */
  public content(): Promise<IZCircusDriver> {
    return this.driver.select(".ZCarousel-content");
  }

  /**
   * Finds the button that advances the carousel.
   */
  public forward(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZButtonComponentModel,
      "carousel-forward",
    );
  }

  /**
   * Finds the button that moves the carousel backward.
   */
  public reverse(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZButtonComponentModel,
      "carousel-reverse",
    );
  }
}
