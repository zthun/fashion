import type { ZDeviceValue, ZSizeGap } from "@zthun/fashion-tailor";
import {
  createSizeChartVariedCss,
  ZDeviceValues,
  ZSizeFixed,
  ZSizeVaried,
  ZSizeVoid,
} from "@zthun/fashion-tailor";
import { css, cssJoinDefined, ZOrientation } from "@zthun/helpful-fn";
import type { Property } from "csstype";

import type { IZComponentDomEvents } from "../component/component-dom-events.mjs";
import type { IZComponentHeight } from "../component/component-height.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentOrientation } from "../component/component-orientation.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentTabIndex } from "../component/component-tab-index.mjs";
import type { IZComponentWidth } from "../component/component-width.mjs";
import { useFashionDevice, useFashionTailor } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Props for arranging children using Flexbox.
 */
export interface IZStack
  extends
    IZComponentHierarchy,
    IZComponentStyle,
    IZComponentName,
    IZComponentDomEvents<HTMLDivElement>,
    IZComponentOrientation,
    IZComponentWidth<ZSizeVaried>,
    IZComponentHeight<ZSizeVaried>,
    IZComponentTabIndex {
  /**
   * The Flexbox alignment rules, optionally configured by breakpoint.
   */
  align?: {
    items?: ZDeviceValue<Property.AlignItems>;
    content?: ZDeviceValue<Property.AlignContent>;
  };
  /**
   * The spacing between items, optionally configured by breakpoint.
   */
  gap?: ZDeviceValue<ZSizeGap>;
  /**
   * The Flexbox justification rules, optionally configured by breakpoint.
   */
  justify?: { content?: ZDeviceValue<Property.JustifyContent> };
  /**
   * Uses an inline flex container when enabled.
   */
  inline?: boolean;
  /**
   * Controls whether items can wrap onto additional lines at each breakpoint.
   */
  wrap?: ZDeviceValue<Property.FlexWrap>;
}

const DimensionChart = createSizeChartVariedCss();

/**
 * Arranges children in a row or column using Flexbox.
 *
 * @param props -
 *        The children and Flexbox layout settings.
 */
export function ZStack(props: IZStack) {
  const {
    className,
    align,
    justify,
    gap,
    name,
    orientation,
    children,
    inline,
    wrap,
    height,
    width,
    tabIndex,
    ...dom
  } = props;
  const device = useFashionDevice();
  const tailor = useFashionTailor();
  const _display = inline ? "inline-flex" : "flex";
  const _direction = orientation === ZOrientation.Horizontal ? "row" : "column";
  const _gap = new ZDeviceValues(gap, ZSizeVoid.None);
  const _alignItems = new ZDeviceValues(align?.items, "stretch");
  const _alignContent = new ZDeviceValues(align?.content, "normal");
  const _justifyContent = new ZDeviceValues(justify?.content, "start");
  const _wrap = new ZDeviceValues(wrap, "nowrap");
  const _width = new ZDeviceValues(width, ZSizeVaried.Default);
  const _height = new ZDeviceValues(height, ZSizeVaried.Default);

  const _className = useCss(css`
    & {
      align-content: ${_alignContent.xl};
      align-items: ${_alignItems.xl};
      display: ${_display};
      flex-direction: ${_direction};
      flex-wrap: ${_wrap.xl};
      gap: ${tailor.gap(_gap.xl)};
      height: ${DimensionChart[_height.xl]};
      justify-content: ${_justifyContent.xl};
      width: ${DimensionChart[_width.xl]};
    }

    ${device.break(ZSizeFixed.Large)} {
      align-content: ${_alignContent.lg};
      align-items: ${_alignItems.lg};
      flex-wrap: ${_wrap.lg};
      gap: ${tailor.gap(_gap.lg)};
      height: ${DimensionChart[_height.lg]};
      justify-content: ${_justifyContent.lg};
      width: ${DimensionChart[_width.lg]};
    }

    ${device.break(ZSizeFixed.Medium)} {
      align-content: ${_alignContent.md};
      align-items: ${_alignItems.md};
      flex-wrap: ${_wrap.md};
      gap: ${tailor.gap(_gap.md)};
      height: ${DimensionChart[_height.md]};
      justify-content: ${_justifyContent.md};
      width: ${DimensionChart[_width.md]};
    }

    ${device.break(ZSizeFixed.Small)} {
      align-content: ${_alignContent.sm};
      align-items: ${_alignItems.sm};
      flex-wrap: ${_wrap.sm};
      gap: ${tailor.gap(_gap.sm)};
      height: ${DimensionChart[_height.sm]};
      justify-content: ${_justifyContent.sm};
      width: ${DimensionChart[_width.sm]};
    }

    ${device.break(ZSizeFixed.ExtraSmall)} {
      align-content: ${_alignContent.xs};
      align-items: ${_alignItems.xs};
      flex-wrap: ${_wrap.xs};
      gap: ${tailor.gap(_gap.xs)};
      height: ${DimensionChart[_height.xs]};
      justify-content: ${_justifyContent.xs};
      width: ${DimensionChart[_width.xs]};
    }
  `);

  return (
    <div
      className={cssJoinDefined("ZStack-root", _className, className)}
      {...dom}
      data-orientation={orientation}
      data-name={name}
      data-inline={inline}
      tabIndex={tabIndex}
    >
      {children}
    </div>
  );
}
