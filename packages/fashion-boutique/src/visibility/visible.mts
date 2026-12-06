import { useDeviceValue } from "../device/use-device-value.mjs";
import { useDeviceWidth } from "../device/use-device-width.mjs";
import type { IZVisibility } from "./visibility.mjs";

/**
 * Shows content when the condition resolves to `true` at the current device size.
 *
 * @param props -
 *        The visibility condition and content to render when it is true.
 * @returns
 *        The children when the condition is true, or `null` otherwise.
 */
export function ZVisible({ on, children }: IZVisibility) {
  const width = useDeviceWidth();
  const _on = useDeviceValue(width, on, false);
  return _on ? children : null;
}
