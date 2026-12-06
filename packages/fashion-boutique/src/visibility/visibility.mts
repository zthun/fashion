import type { ZDeviceValue } from "@zthun/fashion-tailor";

import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";

/**
 * Props for a component that conditionally renders its children by device size.
 */
export interface IZVisibility extends IZComponentHierarchy {
  /**
   * A condition shared by every device size or a set of breakpoint-specific conditions.
   */
  on: ZDeviceValue<boolean>;
}
