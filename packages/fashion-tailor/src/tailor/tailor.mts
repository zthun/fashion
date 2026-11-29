import { set } from "lodash-es";

import { createSizeChartFixedArithmetic } from "../fixed/size-chart-fixed-arithmetic.mjs";
import { createSizeChartFixedCss } from "../fixed/size-chart-fixed-css.mjs";
import { createSizeChartFixedFibonacci } from "../fixed/size-chart-fixed-fibonacci.mjs";
import type { ZSizeChartFixed } from "../fixed/size-fixed.mjs";
import { ZSizeFixed } from "../fixed/size-fixed.mjs";
import type { ZSizeMargin, ZSizeRounding, ZSizeThickness } from "../size.mjs";
import { createSizeChartVariedCss } from "../varied/size-chart-varied-css.mjs";
import { ZSizeVaried } from "../varied/size-varied.mjs";
import { createSizeChartVoidCss } from "../void/size-chart-void-css.mjs";
import { ZSizeVoid } from "../void/size-void.mjs";

/**
 * Represents a tailor that calculates dimensions based on t-shirt sizes.
 */
export interface IZFashionTailor {
  /**
   * Converts a size enum to a spacing value.
   *
   * Use fixed sizes for margin, padding, and layout gaps. The
   * `ZSizeVaried.Default` preset returns `auto` for margins.
   *
   * @param size -
   *        The size to space out.
   *
   * @returns
   *        A CSS compatible size option.
   */
  gap(size?: ZSizeMargin): string;

  /**
   * Similar to {@link gap}, but uses a smaller multiplier and a smaller
   * base conversion.
   *
   * This is mostly appropriate for border widths and outlines.
   *
   * @param size -
   *        The size to space out.
   *
   * @returns
   *        A CSS compatible size option.
   */
  thickness(size?: ZSizeThickness): string;

  /**
   * Similar to {@link gap} but uses sizes that make sense for border radius values.
   *
   * @param size -
   *        The size to round.
   *
   * @returns
   *        A CSS compatible rounding option.
   */
  rounding(size?: ZSizeRounding): string;
}

/**
 * Converts named sizes into CSS spacing, border thickness, and corner radii.
 */
export class ZFashionTailor {
  private _gaps = {
    ...createSizeChartFixedCss(createSizeChartFixedFibonacci(0.5, 1), "rem"),
    ...createSizeChartVoidCss(),
    [ZSizeVaried.Default]: "auto",
  };

  private _thickness = {
    ...createSizeChartFixedCss(
      createSizeChartFixedArithmetic(0.0625, 0.0625),
      "rem",
    ),
    ...createSizeChartVoidCss(),
  };

  private _rounding = {
    ...createSizeChartFixedCss(
      createSizeChartFixedArithmetic(0.15, 0.25),
      "rem",
    ),
    ...createSizeChartVoidCss(),
    [ZSizeVaried.Full]: "50%",
  };

  private _sizeChart(
    path: keyof ZFashionTailor,
    chart: ZSizeChartFixed<string>,
  ) {
    const _chart = {
      ...chart,
      ...createSizeChartVoidCss(),
      ...createSizeChartVariedCss(),
    };
    const updated = new ZFashionTailor();
    set(updated, path, _chart);
    return updated;
  }

  /**
   * Creates a tailor with a custom fixed-size spacing chart.
   *
   * @param chart -
   *        CSS spacing values keyed by fixed size.
   * @returns
   *        A new tailor with the supplied spacing chart.
   */
  public gapsChart = this._sizeChart.bind(this, "_gaps");
  /**
   * Creates a tailor with a custom fixed-size border thickness chart.
   *
   * @param chart -
   *        CSS border widths keyed by fixed size.
   * @returns
   *        A new tailor with the supplied thickness chart.
   */
  public thicknessChart = this._sizeChart.bind(this, "_thickness");
  /**
   * Creates a tailor with a custom fixed-size rounding chart.
   *
   * @param chart -
   *        CSS border radii keyed by fixed size.
   * @returns
   *        A new tailor with the supplied rounding chart.
   */
  public roundingChart = this._sizeChart.bind(this, "_rounding");

  /**
   * Converts a margin, padding, or gap preset into a CSS value.
   *
   * @param size -
   *        The spacing size, which defaults to medium.
   * @returns
   *        The CSS spacing value.
   */
  public gap(size: ZSizeMargin = ZSizeFixed.Medium): string {
    return this._gaps[size];
  }

  /**
   * Converts a border or outline preset into a CSS width.
   *
   * @param size -
   *        The thickness size, which defaults to extra small.
   * @returns
   *        The CSS border or outline width.
   */
  public thickness(size: ZSizeThickness = ZSizeFixed.ExtraSmall): string {
    return this._thickness[size];
  }

  /**
   * Converts a rounding preset into a CSS border radius.
   *
   * @param size -
   *        The rounding size, which defaults to no rounding.
   * @returns
   *        The CSS border radius.
   */
  public rounding(size: ZSizeRounding = ZSizeVoid.None): string {
    return this._rounding[size];
  }
}
