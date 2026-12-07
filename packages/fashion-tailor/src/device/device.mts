import type { ZSizeChartFixed } from "../fixed/size-fixed.mjs";
import { ZSizeFixed } from "../fixed/size-fixed.mjs";

/**
 * Provides maximum viewport widths in pixels by fixed device size and generates CSS media queries.
 */
export interface IZFashionDevice extends ZSizeChartFixed<number> {
  /**
   * Builds a maximum-width screen media query.
   *
   * @param size -
   *        The breakpoint whose width to use.
   *
   * @returns
   *        The CSS media query.
   */
  break(size: ZSizeFixed): string;
}

/**
 * Provides the default device widths and generates CSS media queries.
 */
export class ZFashionDevice implements IZFashionDevice {
  /** The maximum extra-small viewport width in pixels. */
  public get [ZSizeFixed.ExtraSmall](): number {
    return 600;
  }

  /** The maximum small viewport width in pixels. */
  public get [ZSizeFixed.Small](): number {
    return 900;
  }

  /** The maximum medium viewport width in pixels. */
  public get [ZSizeFixed.Medium](): number {
    return 1200;
  }

  /** The maximum large viewport width in pixels. */
  public get [ZSizeFixed.Large](): number {
    return 1536;
  }

  /** The unbounded extra-large viewport width, represented by `Infinity`. */
  public get [ZSizeFixed.ExtraLarge](): number {
    return Infinity;
  }

  /**
   * {@inheritDoc IZFashionDevice.break}
   */
  public break(size: ZSizeFixed): string {
    const isXl = size === ZSizeFixed.ExtraLarge;
    const width = isXl ? "Infinity" : `${this[size]}px`;
    return `@media only screen and (max-width: ${width})`;
  }
}
