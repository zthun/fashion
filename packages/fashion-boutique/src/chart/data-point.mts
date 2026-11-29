import type { IZFashion } from "@zthun/fashion-theme";

/**
 * A named pair of numeric values with an optional chart color scheme.
 */
export interface IZDataPoint {
  /**
   * The horizontal coordinate. Progress charts use this as the current value.
   */
  x: number;
  /**
   * The vertical coordinate. Progress charts use this as the total.
   */
  y: number;
  /**
   * The optional display name of the point.
   */
  name?: string;
  /**
   * The color scheme for the point.
   */
  fashion?: IZFashion;
}

/**
 * Builds chart data points from numeric coordinates and optional display metadata.
 */
export class ZDataPointBuilder {
  private _point: IZDataPoint;

  /**
   * Initializes a new instance of this object.
   *
   * @param x -
   *        The horizontal coordinate or current progress.
   * @param y -
   *        The vertical coordinate or progress total.
   */
  public constructor(x: number, y: number) {
    this._point = { x, y };
  }

  /**
   * Sets the point's display name.
   *
   * @param val -
   *        The display name.
   * @returns
   *        This builder.
   */
  public name(val: string): this {
    this._point.name = val;
    return this;
  }

  /**
   * Sets the point's color scheme.
   *
   * @param val -
   *        The Fashion color scheme.
   * @returns
   *        This builder.
   */
  public fashion(val: IZFashion): this {
    this._point.fashion = val;
    return this;
  }

  /**
   * Copies the configured data point.
   *
   * @returns
   *        An independent copy of the point.
   */
  public build(): IZDataPoint {
    return structuredClone(this._point);
  }
}
