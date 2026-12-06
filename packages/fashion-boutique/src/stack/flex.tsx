import { cssJoinDefined } from "@zthun/helpful-fn";
import type { Property } from "csstype";

import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";

/**
 * Props for setting the flex behavior of a child.
 */
export interface IZFlex extends IZComponentHierarchy, IZComponentStyle {
  /**
   * The initial main-axis size of the flex item.
   */
  basis?: Property.FlexBasis;

  /**
   * The proportion of available space the item can grow to take.
   */
  grow?: Property.FlexGrow;

  /**
   * The proportion by which the item can shrink.
   */
  shrink?: Property.FlexShrink;
}

/**
 * Wraps content in a flex item with an adjustable basis, grow factor, and shrink factor.
 *
 * @param props -
 *        The content and flex item settings.
 */
export function ZFlex(props: IZFlex) {
  const { basis, children, className, grow, shrink } = props;

  return (
    <div
      className={cssJoinDefined("ZFlex-root", className)}
      style={{ flexBasis: basis, flexGrow: grow, flexShrink: shrink }}
    >
      {children}
    </div>
  );
}
