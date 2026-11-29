import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusActBuilder, ZCircusComponentModel } from "@zthun/cirque";
import { optional, sleep } from "@zthun/helpful-fn";

/**
 * Inspects the Explorer layout and controls the sidebar in component tests.
 */
export class ZExplorerComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZExplorer-root";

  /**
   * Finds the sidebar toggle control.
   */
  public toggler(): Promise<IZCircusDriver> {
    return this.driver.select(".ZExplorer-sidebar-toggler");
  }

  /**
   * Checks the sidebar's rendered expanded state.
   */
  public async expanded(): Promise<boolean> {
    const expanded = await this.driver.attribute("data-expanded");

    return expanded === "true";
  }

  /**
   * Sets the sidebar to the requested state, waiting for its transition if toggled.
   *
   * @param opened -
   *        Whether to expand the sidebar. Defaults to `true`.
   * @returns
   *        A promise that resolves after the transition or immediately if the state already matches.
   */
  public async open(opened: boolean = true) {
    const expanded = await this.expanded();

    if (expanded === opened) {
      // Already in the state we want to be in.
      return;
    }

    const toggle = await this.toggler();

    const act = new ZCircusActBuilder().click().build();
    await toggle.perform(act);

    // Wait for animations to complete.
    await sleep(500);
  }

  /**
   * Finds the sidebar content region.
   */
  public sidebar(): Promise<IZCircusDriver> {
    return this.driver.select(".ZExplorer-sidebar-content");
  }

  /**
   * Finds the main content region.
   */
  public main(): Promise<IZCircusDriver> {
    return this.driver.select(".ZExplorer-main");
  }

  /**
   * Finds the backdrop, or resolves to `null` if it is absent.
   */
  public backdrop(): Promise<IZCircusDriver | null> {
    return optional(this.driver.select(".ZExplorer-backdrop"), null);
  }
}
