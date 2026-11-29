import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZBooleanComponentModel,
  ZWizardComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates controls and rendered output on the wizard demo page.
 */
export class ZWizardPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZWizardPage-root";

  /**
   * Finds the demo wizard.
   */
  public wizard(): Promise<ZWizardComponentModel> {
    return Promise.resolve(new ZWizardComponentModel(this.driver));
  }

  /**
   * Finds the acknowledgment checkbox.
   */
  public understood(): Promise<ZBooleanComponentModel | null> {
    return ZCircusBy.optional(
      this.driver,
      ZBooleanComponentModel,
      "understand",
    );
  }
}
