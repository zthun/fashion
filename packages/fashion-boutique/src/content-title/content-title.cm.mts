import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusComponentModel } from "@zthun/cirque";

/**
 * Locates the avatar, heading, and adornments in a content title.
 */
export class ZContentTitleComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZContentTitle-root";

  private async part(
    name: "avatar" | "heading" | "sub-heading" | "prefix" | "suffix",
  ): Promise<IZCircusDriver | null> {
    const [part] = await this.driver.query(`.ZContentTitle-${name}`);
    return part || null;
  }

  /**
   * Finds the avatar element.
   */
  public avatar(): Promise<IZCircusDriver | null> {
    return this.part("avatar");
  }

  /**
   * Finds the main heading element.
   */
  public heading(): Promise<IZCircusDriver | null> {
    return this.part("heading");
  }

  /**
   * Finds the secondary heading element.
   */
  public subHeading(): Promise<IZCircusDriver | null> {
    return this.part("sub-heading");
  }

  /**
   * Finds the content before the title.
   */
  public prefix(): Promise<IZCircusDriver | null> {
    return this.part("prefix");
  }

  /**
   * Finds the content after the title.
   */
  public suffix(): Promise<IZCircusDriver | null> {
    return this.part("suffix");
  }
}
