import { ZCircusComponentModel } from "@zthun/cirque";
import { ZOrientation } from "@zthun/helpful-fn";

/**
 * Inspects the rendered layout settings of a stack in component tests.
 */
export class ZStackComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZStack-root";

  /**
   * Reads the layout orientation.
   */
  public orientation(): Promise<ZOrientation> {
    return this.driver.attribute<ZOrientation>(
      "data-orientation",
      ZOrientation.Vertical,
    );
  }

  /**
   * Checks whether the stack is displayed inline.
   */
  public async inline(): Promise<boolean> {
    const inline = await this.driver.attribute<"true" | "false">(
      "data-inline",
      "false",
    );
    return inline !== "false";
  }
}
