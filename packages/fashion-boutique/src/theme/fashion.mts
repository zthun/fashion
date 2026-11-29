import type { IZFashionDevice, IZFashionTailor } from "@zthun/fashion-tailor";
import { ZFashionDevice, ZFashionTailor } from "@zthun/fashion-tailor";
import type { ZFashionName } from "@zthun/fashion-theme";
import { ZFashionThemeBuilder } from "@zthun/fashion-theme";
import { createContext, use } from "react";

/**
 * Provides the active palette and defaults to the theme builder's standard palette.
 */
export const ZFashionThemeContext = createContext(
  new ZFashionThemeBuilder().build(),
);

/**
 * Reads the active Fashion theme.
 *
 * @returns
 *        The theme supplied by the nearest provider, or the default theme.
 */
export function useFashionTheme() {
  return use(ZFashionThemeContext);
}

/**
 * Looks up a color scheme in the active theme.
 *
 * @param name -
 *        The key of the color scheme to read.
 * @returns
 *        The named scheme, or `undefined` when no name is supplied.
 */
export function useFashion(name: ZFashionName | undefined) {
  const context = useFashionTheme();
  return name ? context[name] : undefined;
}

/**
 * Provides the size conversions used by Fashion components.
 */
export const ZFashionTailorContext = createContext<IZFashionTailor>(
  new ZFashionTailor(),
);

/**
 * Reads the active spacing and border size conversions.
 *
 * @returns
 *        The tailor supplied by the nearest provider, or the default tailor.
 */
export function useFashionTailor() {
  return use(ZFashionTailorContext);
}

/**
 * Provides the device breakpoints used by Fashion components.
 */
export const ZFashionDeviceContext = createContext<IZFashionDevice>(
  new ZFashionDevice(),
);

/**
 * Reads the active device breakpoints.
 *
 * @returns
 *        The device supplied by the nearest provider, or the default device.
 */
export function useFashionDevice() {
  return use(ZFashionDeviceContext);
}
