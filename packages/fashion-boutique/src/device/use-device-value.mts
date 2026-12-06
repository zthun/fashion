import type { ZDeviceValue, ZSizeFixed } from "@zthun/fashion-tailor";
import { ZDeviceValues } from "@zthun/fashion-tailor";
import type { ZOptional } from "@zthun/helpful-fn";
import { useMemo } from "react";

export function useDeviceValue<T>(
  width: ZSizeFixed,
  value: ZOptional<ZDeviceValue<T>>,
  fallback: T,
): T;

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
