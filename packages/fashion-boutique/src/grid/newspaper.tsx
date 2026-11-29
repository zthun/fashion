import type { ZDeviceValue } from "@zthun/fashion-tailor";
import { ZDeviceValues, ZSizeVaried } from "@zthun/fashion-tailor";
import { cssJoinDefined } from "@zthun/helpful-fn";

import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZGrid } from "./grid.js";
import { ZGrid } from "./grid.js";
import { ZGridSpan } from "./grid-span.js";

/**
 * A column number in the twelve-column newspaper grid.
 */
export type ZNewspaperColumn = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
/**
 * The inclusive first and last columns for the content.
 */
export type ZNewspaperRange = [ZNewspaperColumn, ZNewspaperColumn];

/**
 * Props for positioning content in a twelve-column grid.
 */
export interface IZNewspaper extends IZComponentStyle, IZComponentHierarchy {
  /**
   * Additional props for the underlying grid.
   */
  GridProps?: Omit<
    IZGrid,
    "columns" | "children" | "className" | "name" | "width" | "height"
  >;
  /**
   * The inclusive column range for the content, optionally set by breakpoint. Defaults to all twelve columns.
   */
  range?: ZDeviceValue<ZNewspaperRange>;
}

/**
 * Renders content within an inclusive column range in a twelve-column layout.
 *
 * @param props -
 *        The content, column range, and grid settings.
 */
export function ZNewspaper(props: IZNewspaper) {
  const { GridProps, className, range, children } = props;

  const _range = new ZDeviceValues(range, [1, 12]);

  const [sXl, eXl] = _range.xl;
  const [sLg, eLg] = _range.lg;
  const [sMd, eMd] = _range.md;
  const [sSm, eSm] = _range.sm;
  const [sXs, eXs] = _range.xs;

  return (
    <ZGrid
      {...GridProps}
      className={cssJoinDefined("ZNewspaper-root", className)}
      columns="1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr"
      width={ZSizeVaried.Full}
    >
      <ZGridSpan
        columnStart={{
          xl: sXl,
          lg: sLg,
          md: sMd,
          sm: sSm,
          xs: sXs,
        }}
        columnEnd={{
          xl: eXl + 1,
          lg: eLg + 1,
          md: eMd + 1,
          sm: eSm + 1,
          xs: eXs + 1,
        }}
      >
        {children}
      </ZGridSpan>
    </ZGrid>
  );
}
