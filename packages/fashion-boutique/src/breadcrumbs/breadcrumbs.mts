import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";

/**
 * Shared props for selecting an item in a breadcrumb trail.
 */
export interface IZBreadcrumbs extends IZComponentStyle, IZComponentName {
  /**
   * Called with the path selected in the trail.
   */
  onPathSelected?(path: string): void;
}
