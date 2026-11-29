import { ZCircusActBuilder, ZCircusComponentModel } from "@zthun/cirque";
import type { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZSizeVoid } from "@zthun/fashion-tailor";

/**
 * Interacts with a bubble and reads its rendered style metadata.
 */
export class ZBubbleComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZBubble-root";

  /**
   * Clicks the bubble.
   *
   * @returns
   *        A promise that resolves after the click.
   */
  public async click() {
    const act = new ZCircusActBuilder().click().build();
    await this.driver.perform(act);
  }

  /**
   * Reads the bubble's border width preset.
   *
   * @returns
   *        A promise for the border preset, or no size when the attribute is absent.
   */
  public borderSize(): Promise<ZSizeFixed | ZSizeVoid> {
    return this.driver.attribute("data-border-size", ZSizeVoid.None);
  }

  /**
   * Reads the bubble's color scheme name.
   *
   * @returns
   *        A promise for the name, or an empty string when none is set.
   */
  public fashion(): Promise<string> {
    return this.driver.attribute("data-fashion", "");
  }
}
