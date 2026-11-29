import type { ZSizeChartFixed } from "../fixed/size-fixed.mjs";
import { ZSizeFixed } from "../fixed/size-fixed.mjs";

/**
 * Generates CSS media queries for named device widths.
 */
export interface IZFashionDevice {
  /**
   * Builds a maximum-width screen media query.
   *
   * @param size -
   *        The breakpoint whose width to use.
   * @returns
   *        The CSS media query.
   */
  break(size: ZSizeFixed): string;
}

/**
 * Generates CSS media queries using a configurable width chart.
 */
export class ZFashionDevice implements IZFashionDevice {
  /**
   * The maximum screen width for each fixed size, expressed as a CSS dimension.
   */
  public breakpoints: ZSizeChartFixed<string> = {
    [ZSizeFixed.ExtraSmall]: "600px",
    [ZSizeFixed.Small]: "900px",
    [ZSizeFixed.Medium]: "1200px",
    [ZSizeFixed.Large]: "1536px",
    [ZSizeFixed.ExtraLarge]: "Infinity",
  };

  /**
   * {@inheritDoc IZFashionDevice.break}
   */
  public break(size: ZSizeFixed): string {
    const width = this.breakpoints[size];
    return `@media only screen and (max-width: ${width})`;
  }
}
