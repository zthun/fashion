import {
  ZCircusActBuilder,
  ZCircusComponentModel,
  ZCircusKeyboardQwerty,
} from "@zthun/cirque";

/**
 * Exercises pointer and keyboard activation on a tile.
 */
export class ZTileComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZTile-root";

  /**
   * Clicks the tile.
   */
  public async click() {
    const act = new ZCircusActBuilder().click().build();
    await this.driver.perform(act);
  }

  /**
   * Activates the tile with Enter.
   */
  public async enter() {
    const act = new ZCircusActBuilder()
      .press(ZCircusKeyboardQwerty.enter)
      .build();
    await this.driver.perform(act);
  }

  /**
   * Activates the tile with Space.
   */
  public async space() {
    const act = new ZCircusActBuilder()
      .press(ZCircusKeyboardQwerty.space)
      .build();
    await this.driver.perform(act);
  }
}
