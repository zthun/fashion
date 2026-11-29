import { useFashion } from "@zthun/fashion-boutique";
import type { IZFashion, ZFashionName } from "@zthun/fashion-theme";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";

/**
 * The resolved color scheme, selected name, and setter for the selection.
 */
export type FashionState = [
  IZFashion | undefined,
  ZFashionName | undefined,
  Dispatch<SetStateAction<ZFashionName>>,
];

/**
 * Tracks a theme color scheme selection for an interactive demo.
 *
 * @param initial -
 *        The initially selected scheme name.
 * @returns
 *        The resolved scheme, selected name, and setter.
 */
export function useFashionState(initial?: ZFashionName): FashionState {
  const [name, setName] = useState<ZFashionName | undefined>(initial);
  const fashion = useFashion(name);
  return [fashion, name, setName];
}
