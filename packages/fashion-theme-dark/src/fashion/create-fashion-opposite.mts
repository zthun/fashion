import { ZFashionBuilder } from "@zthun/fashion-theme";

import { createFashionLight } from "./create-fashion-light.mjs";

/**
 * Builds the dark theme color scheme for the light scheme used to contrast with the dark theme.
 */
export function createFashionOpposite() {
  return new ZFashionBuilder()
    .copy(createFashionLight())
    .name("Opposite")
    .build();
}
