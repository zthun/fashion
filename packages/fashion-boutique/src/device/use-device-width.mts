import { ZSizeFixed } from "@zthun/fashion-tailor";
import { firstDefined } from "@zthun/helpful-fn";
import { useSyncExternalStore } from "react";

import { useFashionDevice } from "../theme/fashion.mjs";

const sizes = Object.values(ZSizeFixed);

function subscribeToViewportResize(onResize: () => void) {
  const controller = new AbortController();
  const { signal } = controller;

  window.addEventListener("resize", onResize, { signal });
  return () => controller.abort();
}

/**
 * Reads the device size for the current layout
 * viewport using the active breakpoint chart.
 *
 * Resize events update the snapshot when the device
 * size changes. Server rendering and initial hydration
 * resolve the size at a viewport width of zero.
 *
 * @returns
 *        The first device size whose maximum width
 *        includes the viewport, or `xl` if none does.
 */
export function useDeviceWidth(): ZSizeFixed {
  const device = useFashionDevice();

  function getDeviceSize(width: number): ZSizeFixed {
    const size = sizes.find((size) => width <= device[size]);
    return firstDefined(ZSizeFixed.ExtraLarge, size);
  }

  return useSyncExternalStore(
    subscribeToViewportResize,
    () => getDeviceSize(window.innerWidth),
    () => getDeviceSize(0),
  );
}
