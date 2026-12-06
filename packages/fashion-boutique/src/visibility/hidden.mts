import { useDeviceValue } from "../device/use-device-value.mjs";
import { useDeviceWidth } from "../device/use-device-width.mjs";
import type { IZVisibility } from "./visibility.mjs";

export function ZHidden({ on, children }: IZVisibility) {
  const width = useDeviceWidth();
  const _on = useDeviceValue(width, on, false);

  return _on ? null : children;
}
