import type { ZDeviceValue, ZSizeGap } from "@zthun/fashion-tailor";
import {
  createSizeChartVariedCss,
  ZDeviceValues,
  ZSizeFixed,
  ZSizeVaried,
  ZSizeVoid,
} from "@zthun/fashion-tailor";
import { css, cssJoinDefined } from "@zthun/helpful-fn";
import type { Property } from "csstype";

import type { IZComponentHeight } from "../component/component-height.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentWidth } from "../component/component-width.mjs";
import { useFashionDevice, useFashionTailor } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Props for arranging children in a responsive CSS grid.
 */
export interface IZGrid
  extends
    IZComponentStyle,
    IZComponentHierarchy,
    IZComponentHeight<ZSizeVaried>,
    IZComponentWidth<ZSizeVaried> {
  /**
   * The alignment rules for the grid.
   */
  align?: {
    items?: ZDeviceValue<Property.AlignItems>;
    content?: ZDeviceValue<Property.AlignContent>;
  };

  /**
   * The justification rules for the grid.
   */
  justify?: {
    items?: ZDeviceValue<Property.JustifyItems>;
    content?: ZDeviceValue<Property.JustifyContent>;
  };
  /**
   * The spacing between cells.
   */
  gap?: ZDeviceValue<ZSizeGap>;

  /**
   * The CSS column track list, optionally configured by breakpoint.
   */
  columns?: ZDeviceValue<Property.GridTemplateColumns>;

  /**
   * The CSS row track list, optionally configured by breakpoint.
   */
  rows?: Property.GridTemplateRows;
}

const DimensionChart = createSizeChartVariedCss();

/**
 * Represents a layout that lines up items using CSS Grid.
 *
 * @param props -
 *        The properties for this component.
 *
 * @returns
 *        The JSX used to render this layout.
 */
export function ZGrid({
  align,
  className,
  children,
  columns,
  gap,
  justify,
  rows,
  width,
  height,
}: IZGrid) {
  const tailor = useFashionTailor();
  const device = useFashionDevice();

  const _width = new ZDeviceValues(width, ZSizeVaried.Default);
  const _height = new ZDeviceValues(height, ZSizeVaried.Default);
  const _columns = new ZDeviceValues(columns, undefined);
  const _gap = new ZDeviceValues(gap, ZSizeVoid.None);
  const _alignItems = new ZDeviceValues(align?.items, "normal");
  const _alignContent = new ZDeviceValues(align?.content, "normal");
  const _justifyItems = new ZDeviceValues(justify?.items, "normal");
  const _justifyContent = new ZDeviceValues(justify?.content, "normal");

  const _className = useCss(css`
    &.ZGrid-root {
      align-content: ${_alignContent.xl};
      align-items: ${_alignItems.xl};
      display: grid;
      grid-template-rows: ${rows};
      justify-content: ${_justifyContent.xl};
      justify-items: ${_justifyItems.xl};

      gap: ${tailor.gap(_gap.xl)};
      grid-template-columns: ${_columns.xl};
      height: ${DimensionChart[_height.xl]};
      width: ${DimensionChart[_width.xl]};
    }

    ${device.break(ZSizeFixed.Large)} {
      &.ZGrid-root {
        align-content: ${_alignContent.lg};
        align-items: ${_alignItems.lg};
        gap: ${tailor.gap(_gap.lg)};
        grid-template-columns: ${_columns.lg};
        height: ${DimensionChart[_height.lg]};
        justify-content: ${_justifyContent.lg};
        justify-items: ${_justifyItems.lg};
        width: ${DimensionChart[_width.lg]};
      }
    }

    ${device.break(ZSizeFixed.Medium)} {
      &.ZGrid-root {
        align-content: ${_alignContent.md};
        align-items: ${_alignItems.md};
        gap: ${tailor.gap(_gap.md)};
        grid-template-columns: ${_columns.md};
        height: ${DimensionChart[_height.md]};
        justify-content: ${_justifyContent.md};
        justify-items: ${_justifyItems.md};
        width: ${DimensionChart[_width.md]};
      }
    }

    ${device.break(ZSizeFixed.Small)} {
      &.ZGrid-root {
        align-content: ${_alignContent.sm};
        align-items: ${_alignItems.sm};
        gap: ${tailor.gap(_gap.sm)};
        grid-template-columns: ${_columns.sm};
        height: ${DimensionChart[_height.sm]};
        justify-content: ${_justifyContent.sm};
        justify-items: ${_justifyItems.sm};
        width: ${DimensionChart[_width.sm]};
      }
    }

    ${device.break(ZSizeFixed.ExtraSmall)} {
      &.ZGrid-root {
        align-content: ${_alignContent.xs};
        align-items: ${_alignItems.xs};
        gap: ${tailor.gap(_gap.xs)};
        grid-template-columns: ${_columns.xs};
        height: ${DimensionChart[_height.xs]};
        justify-content: ${_justifyContent.xs};
        justify-items: ${_justifyItems.xs};
        width: ${DimensionChart[_width.xs]};
      }
    }
  `);

  return (
    <div className={cssJoinDefined("ZGrid-root", className, _className)}>
      {children}
    </div>
  );
}
