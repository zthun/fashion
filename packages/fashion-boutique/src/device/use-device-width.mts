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
