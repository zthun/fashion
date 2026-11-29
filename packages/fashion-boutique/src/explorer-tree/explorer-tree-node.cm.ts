import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusActBuilder, ZCircusComponentModel } from "@zthun/cirque";
import { firstDefined } from "@zthun/helpful-fn";
import { first } from "lodash-es";

/**
 * Inspects and activates Explorer tree nodes in component tests.
 */
export class ZExplorerTreeNodeComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZExplorerTreeNode-root";

  /**
   * Finds the clickable content of the node.
   */
  public async content(): Promise<IZCircusDriver> {
    return this.driver.select(".ZExplorerTreeNode-content");
  }

  /**
   * Checks whether the node is rendered as expanded.
   */
  public async expanded(): Promise<boolean> {
    const expanded = await this.driver.attribute("data-expanded");
    return expanded !== "false";
  }

  /**
   * Checks the node's rendered highlight state.
   */
  public async highlighted(): Promise<boolean> {
    const highlighted = await this.driver.attribute("data-highlighted");
    return highlighted !== "false";
  }

  /**
   * Clicks the node if it needs to change state.
   *
   * @param expanded -
   *        The desired expansion state. Omit it to click regardless of the current state.
   */
  public async toggle(expanded?: boolean): Promise<void> {
    const current = await this.expanded();

    if (expanded === current) {
      return;
    }

    const content = await this.content();

    try {
      const act = new ZCircusActBuilder().click().build();
      await content.perform(act);
    } catch {
      // Happens if nonInteractive is true.
      return;
    }
  }

  /**
   * Reads the node's data name, if present.
   */
  public name(): Promise<string | null> {
    return this.driver.attribute("data-name");
  }

  /**
   * Clicks the node to activate it or toggle its expansion.
   */
  public click = this.toggle.bind(this, undefined);

  /**
   * Finds the node's avatar, or resolves to null if there is none.
   */
  public async avatar(): Promise<IZCircusDriver | null> {
    const content = await this.content();
    const avatar = await content.query(":scope > .ZExplorerTreeNode-avatar");
    return firstDefined(null, first(avatar));
  }

  /**
   * Finds the visible heading, or resolves to null if there is none.
   */
  public async heading(): Promise<IZCircusDriver | null> {
    const content = await this.content();
    const heading = await content.query(":scope > .ZExplorerTreeNode-heading");
    return firstDefined(null, first(heading));
  }

  /**
   * Finds the child nodes nested under this branch.
   */
  public async nodes(): Promise<ZExplorerTreeNodeComponentModel[]> {
    // Can't use ZCircusBy since that is recursive.  We want the
    // direct nodes.
    if (!(await this.expanded())) {
      return [];
    }

    const selector = `:scope > .ZExplorerTreeNode-children > ${ZExplorerTreeNodeComponentModel.Selector}`;
    const children = await this.driver.query(selector);

    return children.map((ch) => new ZExplorerTreeNodeComponentModel(ch));
  }
}
