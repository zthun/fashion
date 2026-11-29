import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusComponentModel } from "@zthun/cirque";
import { firstDefined } from "@zthun/helpful-fn";

/**
 * Locates the chip's body and adornments in component tests.
 */
export class ZChipComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZChip-root";

  /**
   * Finds the prefix, or resolves to null if it is absent.
   */
  public async prefix(): Promise<IZCircusDriver | null> {
    const [prefix] = await this.driver.query(".ZChip-prefix");
    return firstDefined(null, prefix);
  }

  /**
   * Finds the suffix, or resolves to null if it is absent.
   */
  public async suffix(): Promise<IZCircusDriver | null> {
    const [suffix] = await this.driver.query(".ZChip-suffix");
    return firstDefined(null, suffix);
  }

  /**
   * Finds the body of the chip.
   */
  public async body(): Promise<IZCircusDriver> {
    return this.driver.select(".ZChip-body");
  }

  /**
   * Reads the color scheme name, if present.
   */
  public async fashion(): Promise<string | null> {
    return this.driver.attribute<string>("data-fashion");
  }
}
