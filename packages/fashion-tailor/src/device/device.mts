import type { ZSizeChartFixed } from "../fixed/size-fixed.mjs";
import { ZSizeFixed } from "../fixed/size-fixed.mjs";

/**
 * Generates CSS media queries for named device widths.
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
 * Generates CSS media queries using a configurable width chart.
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

  public get [ZSizeFixed.ExtraSmall](): number {
    return ZFashionDevice.Widths[ZSizeFixed.ExtraSmall];
  }

  public get [ZSizeFixed.Small](): number {
    return ZFashionDevice.Widths[ZSizeFixed.Small];
  }

  public get [ZSizeFixed.Medium](): number {
    return ZFashionDevice.Widths[ZSizeFixed.Medium];
  }

  public get [ZSizeFixed.Large](): number {
    return ZFashionDevice.Widths[ZSizeFixed.Large];
  }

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
