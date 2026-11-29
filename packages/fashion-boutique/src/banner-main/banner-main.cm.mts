import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZContentTitleComponentModel } from "../content-title/content-title.cm.mjs";

/**
 * The component model for the banner main component.
 */
export class ZBannerMainComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZBannerMain-root";

  /**
   * Finds the banner's content title.
   */
  public title(): Promise<ZContentTitleComponentModel> {
    return ZCircusBy.first(this.driver, ZContentTitleComponentModel);
  }

  /**
   * Finds the main content region.
   */
  public main(): Promise<IZCircusDriver> {
    return this.driver.select(".ZBannerMain-content");
  }
}
