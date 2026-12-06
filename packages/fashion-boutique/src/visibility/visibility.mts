import type { ZDeviceValue } from "@zthun/fashion-tailor";

import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";

export interface IZVisibility extends IZComponentHierarchy {
  on: ZDeviceValue<boolean>;
}
