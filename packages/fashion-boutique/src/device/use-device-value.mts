import type { ZDeviceValue, ZSizeFixed } from "@zthun/fashion-tailor";
import { ZDeviceValues } from "@zthun/fashion-tailor";
import type { ZOptional } from "@zthun/helpful-fn";
import { useMemo } from "react";

/**
 * Resolves a uniform value or breakpoint overrides for a device size.
 *
 * @typeParam T -
 *        The value type.
 *
 * @param width -
 *        The device size to look up.
 * @param value -
 *        The uniform value or breakpoint overrides. Missing overrides inherit from larger sizes.
 * @param fallback -
 *        The value to use when `value` is nullish.
 *
 * @returns
 *        The resolved value at the requested device size.
 */
export function useDeviceValue<T>(
  width: ZSizeFixed,
  value: ZOptional<ZDeviceValue<T>>,
  fallback: T,
): T;

/**
 * Resolves a uniform value or breakpoint overrides for a device size.
 *
 * @typeParam T -
 *        The value type.
 *
 * @param width -
 *        The device size to look up.
 * @param value -
 *        The uniform value or breakpoint overrides. Missing overrides inherit from larger sizes.
 * @param fallback -
 *        The optional value to use when `value` is nullish.
 *
 * @returns
 *        The resolved value, or `undefined` when both the value and fallback are absent.
 */
export function useDeviceValue<T>(
  width: ZSizeFixed,
  value: ZOptional<ZDeviceValue<T>>,
  fallback?: T,
): T | undefined;

export function useDeviceValue<T>(
  width: ZSizeFixed,
  value: ZOptional<ZDeviceValue<T>>,
  fallback?: T,
) {
  const map = useMemo(
    () => new ZDeviceValues(value, fallback),
    [value, fallback],
  );

  return useMemo(() => map[width], [map, width]);
}
