import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZFormButtonComponentModel } from "./form-button.cm.mjs";
import { ZFormFieldComponentModel } from "./form-field.cm.mjs";

/**
 * Locates fields and buttons in a Fashion form.
 */
export class ZFormComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZForm-root";

  /**
   * Finds a field by its metadata ID.
   *
   * @param id -
   *        The metadata ID of the field.
   */
  public field(id: string): Promise<ZFormFieldComponentModel> {
    return ZCircusBy.first(this.driver, ZFormFieldComponentModel, id);
  }

  /**
   * Finds a form button by its rendered name.
   *
   * @param name -
   *        The button name.
   */
  public button(name: string): Promise<ZFormButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZFormButtonComponentModel, name);
  }
}
