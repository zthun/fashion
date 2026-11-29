import { firstDefined } from "@zthun/helpful-fn";

/**
 * Specifies a default value and optional overrides for smaller breakpoints.
 */
export interface IZDeviceValues<T> {
  /**
   * Default value for all devices.
   */
  xl: T;
  /**
   * Value for a large breakpoint.
   */
  lg?: T;
  /**
   * Value for a medium breakpoint.
   */
  md?: T;
  /**
   * Value for a small breakpoint.
   */
  sm?: T;
  /**
   * Value for an extra small breakpoint.
   */
  xs?: T;
}

/**
 * A single value or a set of breakpoint overrides with a required default.
 */
export type ZDeviceValue<T> = T | IZDeviceValues<T>;

/**
 * Checks whether a value supplies breakpoint overrides.
 *
 * @param value -
 *        The value to inspect.
 * @returns
 *        Whether the value is non-null and has its own `xl` property.
 */
export function isDeviceValues<T>(
  value: ZDeviceValue<T> | null | undefined,
): value is IZDeviceValues<T> {
  return value != null && Object.prototype.hasOwnProperty.call(value, "xl");
}

/**
 * Resolves a value at each breakpoint, carrying defaults from larger to smaller sizes.
 */
export class ZDeviceValues<T> implements Required<Readonly<IZDeviceValues<T>>> {
  /**
   * The value used above the large breakpoint.
   */
  public readonly xl: T;
  /**
   * The value at the large breakpoint, falling back to `xl`.
   */
  public readonly lg: T;
  /**
   * The value at the medium breakpoint, falling back to `lg`.
   */
  public readonly md: T;
  /**
   * The value at the small breakpoint, falling back to `md`.
   */
  public readonly sm: T;
  /**
   * The value at the extra-small breakpoint, falling back to `sm`.
   */
  public readonly xs: T;

  /**
   * Initializes a new instance of this object.
   *
   * @param value -
   *        A uniform value or a breakpoint map with optional overrides.
   * @param fallback -
   *        The value used at every breakpoint when no value is supplied.
   */
  public constructor(value: ZDeviceValue<T> | undefined | null, fallback: T) {
    if (isDeviceValues(value)) {
      this.xl = value.xl;
      this.lg = firstDefined(this.xl, value.lg);
      this.md = firstDefined(this.lg, value.md);
      this.sm = firstDefined(this.md, value.sm);
      this.xs = firstDefined(this.sm, value.xs);
    } else {
      this.xl = firstDefined(fallback, value);
      this.lg = firstDefined(fallback, value);
      this.md = firstDefined(fallback, value);
      this.sm = firstDefined(fallback, value);
      this.xs = firstDefined(fallback, value);
    }
  }
}
