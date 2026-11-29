import type { ZSizeGap, ZSizeThickness } from "@zthun/fashion-tailor";
import {
  createSizeChartFixedCss,
  createSizeChartFixedGeometric,
  ZDeviceValues,
  ZSizeFixed,
} from "@zthun/fashion-tailor";
import { ZColorPicker } from "@zthun/fashion-theme";
import { css, cssJoinDefined, firstDefined } from "@zthun/helpful-fn";
import { useKeyboardActivate } from "@zthun/helpful-react";
import type { KeyboardEvent, MouseEvent } from "react";

import type { IZComponentFashion } from "../component/component-fashion.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentWidth } from "../component/component-width.mjs";
import {
  useFashionDevice,
  useFashionTailor,
  useFashionTheme,
} from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Props for a circular themed container.
 */
export interface IZBubble
  extends
    IZComponentStyle,
    IZComponentName,
    IZComponentWidth<ZSizeFixed, ZSizeFixed>,
    IZComponentHierarchy,
    IZComponentFashion {
  /**
   * The inner spacing preset.
   */
  padding?: ZSizeGap;
  /**
   * Controls the bubble border width.
   */
  border?: ZSizeThickness;

  /**
   * Called when the bubble is activated by pointer or keyboard.
   */
  onClick?: (event: MouseEvent | KeyboardEvent) => void;
}

const WidthChart = {
  ...createSizeChartFixedCss(createSizeChartFixedGeometric(2, 1), "rem"),
};

/**
 * Renders a circular themed container that can respond to activation.
 *
 * @param props -
 *        The content, appearance, and activation props.
 */
export function ZBubble(props: IZBubble) {
  const device = useFashionDevice();
  const tailor = useFashionTailor();
  const { component } = useFashionTheme();
  const {
    children,
    className,
    name,
    border,
    fashion,
    padding,
    onClick,
    width,
  } = props;
  const active = !!onClick;
  const { onKey, tabIndex } = useKeyboardActivate(onClick);

  const picker = new ZColorPicker(firstDefined(component, fashion));
  const _width = new ZDeviceValues(width, ZSizeFixed.Medium);

  const _className = useCss(css`
    &.ZBubble-root {
      align-content: center;
      align-items: center;
      background: ${picker.idle.background};
      color: ${picker.idle.contrast};
      cursor: ${active ? "pointer" : "default"};
      border-width: ${tailor.thickness(border)};
      border-style: solid;
      border-color: ${picker.idle.border};
      border-radius: 50%;
      clip-path: circle();
      display: flex;
      flex-direction: column;
      height: ${WidthChart[_width.xl]};
      justify-content: center;
      padding: ${tailor.gap(padding)};
      width: ${WidthChart[_width.xl]};
    }

    &.ZBubble-root:focus {
      background: ${active ? picker.focus.background : picker.idle.background};
      border-color: ${active ? picker.focus.border : picker.idle.border};
      color: ${active ? picker.focus.contrast : picker.idle.contrast};
      outline: "none";
    }

    &.ZBubble-root:hover {
      background: ${active ? picker.hover.background : picker.idle.background};
      border-color: ${active ? picker.hover.border : picker.idle.border};
      color: ${active ? picker.hover.contrast : picker.idle.contrast};
    }

    ${device.break(ZSizeFixed.Large)} {
      &.ZBubble-root {
        height: ${WidthChart[_width.lg]};
        width: ${WidthChart[_width.lg]};
      }
    }

    ${device.break(ZSizeFixed.Medium)} {
      &.ZBubble-root {
        height: ${WidthChart[_width.md]};
        width: ${WidthChart[_width.md]};
      }
    }

    ${device.break(ZSizeFixed.Small)} {
      &.ZBubble-root {
        height: ${WidthChart[_width.sm]};
        width: ${WidthChart[_width.sm]};
      }
    }

    ${device.break(ZSizeFixed.ExtraSmall)} {
      &.ZBubble-root {
        height: ${WidthChart[_width.xs]};
        width: ${WidthChart[_width.xs]};
      }
    }
  `);

  return (
    <div
      className={cssJoinDefined("ZBubble-root", className, _className)}
      data-name={name}
      data-border-size={border}
      data-fashion={fashion?.name}
      onClick={onClick}
      onKeyDown={onKey}
      tabIndex={tabIndex}
    >
      {children}
    </div>
  );
}
