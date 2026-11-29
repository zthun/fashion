import type { IZCircusDriver } from "@zthun/cirque";
import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { required } from "@zthun/helpful-fn";

import { ZButtonComponentModel } from "../button/button.cm.mjs";
import { ZCardComponentModel } from "../card/card.cm.mjs";

/**
 * Inspects wizard pages and locates navigation controls in component tests.
 */
export class ZWizardComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZWizard-root";

  /**
   * Accesses the card that surrounds the wizard page.
   */
  public card(): Promise<ZCardComponentModel> {
    return Promise.resolve(new ZCardComponentModel(this.driver));
  }

  private async _footer(): Promise<IZCircusDriver> {
    const card = await this.card();
    return await required(card.footer());
  }

  /**
   * Reads the zero-based page index.
   */
  public async page(): Promise<number> {
    const page = await this.driver.attribute("data-page", "0");
    return +page;
  }

  /**
   * Finds the Next button, or resolves to `null` when it is absent.
   */
  public async next(): Promise<ZButtonComponentModel | null> {
    return ZCircusBy.optional(
      await this._footer(),
      ZButtonComponentModel,
      "next",
    );
  }

  /**
   * Finds the Previous button.
   */
  public async previous(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(
      await this._footer(),
      ZButtonComponentModel,
      "previous",
    );
  }

  /**
   * Finds the Finish button, or resolves to `null` when it is absent.
   */
  public async finish(): Promise<ZButtonComponentModel | null> {
    return ZCircusBy.optional(
      await this._footer(),
      ZButtonComponentModel,
      "finish",
    );
  }
}
