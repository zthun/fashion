import type { IZCircusDriver } from "@zthun/cirque";
import {
  ZCircusActBuilder,
  ZCircusComponentModel,
  ZCircusKeyboardQwerty,
} from "@zthun/cirque";
import type { ZSideAnchor } from "@zthun/helpful-fn";
import { firstDefined } from "@zthun/helpful-fn";

/**
 * Inspects the parts and native open state of a dialog.
 */
export class ZDialogComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZDialog-root";

  /**
   * Reads the drawer anchor, or `null` when the dialog has no anchor.
   */
  public async anchor(): Promise<ZSideAnchor | null> {
    return await this.driver.attribute<ZSideAnchor>("data-anchor");
  }

  /**
   * Checks whether the native dialog has its open attribute.
   */
  public async opened(): Promise<boolean> {
    const open = await this.driver.attribute("open");
    return open != null;
  }

  /**
   * Finds the header, or resolves to `null` when absent.
   */
  public async header(): Promise<IZCircusDriver | null> {
    const [header] = await this.driver.query(".ZDialog-header");
    return firstDefined(null, header);
  }

  /**
   * Finds the footer, or resolves to `null` when absent.
   */
  public async footer(): Promise<IZCircusDriver | null> {
    const [footer] = await this.driver.query(".ZDialog-footer");
    return firstDefined(null, footer);
  }

  /**
   * Reads the dialog's color scheme name, or `null` when absent.
   */
  public async fashion(): Promise<string | null> {
    return this.driver.attribute("data-fashion");
  }

  /**
   * Sends Escape to the dialog.
   *
   * @returns
   *        A promise that resolves after the key action.
   */
  public async close(): Promise<void> {
    const act = new ZCircusActBuilder()
      .press(ZCircusKeyboardQwerty.escape)
      .build();
    await this.driver.perform(act);
  }

  /**
   * Waits for the native dialog to open.
   *
   * @returns
   *        A promise that resolves when the dialog is open.
   */
  public async waitForOpen(): Promise<void> {
    return this.driver.wait(() => this.opened());
  }

  /**
   * Waits for the native dialog to close.
   *
   * @returns
   *        A promise that resolves when the dialog is closed.
   */
  public async waitForClose(): Promise<void> {
    return this.driver.wait(() => this.opened().then((o) => !o));
  }
}
