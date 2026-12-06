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
  private static readonly Widths: ZSizeChartFixed<number> = {
    [ZSizeFixed.ExtraSmall]: 600,
    [ZSizeFixed.Small]: 900,
    [ZSizeFixed.Medium]: 1200,
    [ZSizeFixed.Large]: 1536,
    [ZSizeFixed.ExtraLarge]: Infinity,
  } as const;

  private static readonly Breakpoints: ZSizeChartFixed<string> = {
    [ZSizeFixed.ExtraSmall]: `${ZFashionDevice.Widths.xs}px`,
    [ZSizeFixed.Small]: `${ZFashionDevice.Widths.xs}px`,
    [ZSizeFixed.Medium]: `${ZFashionDevice.Widths.xs}px`,
    [ZSizeFixed.Large]: `${ZFashionDevice.Widths.xs}px`,
    [ZSizeFixed.ExtraLarge]: "Infinity",
  } as const;

  /** The maximum extra-small viewport width in pixels. */
  public get [ZSizeFixed.ExtraSmall](): number {
    return ZFashionDevice.Widths[ZSizeFixed.ExtraSmall];
  }

  /** The maximum small viewport width in pixels. */
  public get [ZSizeFixed.Small](): number {
    return ZFashionDevice.Widths[ZSizeFixed.Small];
  }

  /** The maximum medium viewport width in pixels. */
  public get [ZSizeFixed.Medium](): number {
    return ZFashionDevice.Widths[ZSizeFixed.Medium];
  }

  /** The maximum large viewport width in pixels. */
  public get [ZSizeFixed.Large](): number {
    return ZFashionDevice.Widths[ZSizeFixed.Large];
  }

  /** The unbounded extra-large viewport width, represented by `Infinity`. */
  public get [ZSizeFixed.ExtraLarge](): number {
    return ZFashionDevice.Widths[ZSizeFixed.ExtraLarge];
  }

  /**
   * {@inheritDoc IZFashionDevice.break}
   */
  public break(size: ZSizeFixed): string {
    const width = ZFashionDevice.Breakpoints[size];
    return `@media only screen and (max-width: ${width})`;
  }
}
