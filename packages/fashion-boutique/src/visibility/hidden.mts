import { useDeviceValue } from "../device/use-device-value.mjs";
import { useDeviceWidth } from "../device/use-device-width.mjs";
import type { IZVisibility } from "./visibility.mjs";

/**
 * Hides content when the condition resolves to `true` at the current device size.
 *
 * @param props -
 *        The visibility condition and content to render when it is false.
 * @returns
 *        The children when the condition is false, or `null` otherwise.
 */
export function ZHidden({ on, children }: IZVisibility) {
  const width = useDeviceWidth();
  const _on = useDeviceValue(width, on, false);

  return _on ? null : children;
}
