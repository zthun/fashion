import {
  createSizeChartFixedCss,
  createSizeChartFixedGeometric,
  ZDeviceValues,
  ZSizeFixed,
} from "@zthun/fashion-tailor";
import { ZColorPicker } from "@zthun/fashion-theme";
import { css, firstDefined } from "@zthun/helpful-fn";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useEffect } from "react";

import type { IZComponentDisplay } from "../component/component-display.mjs";
import type { IZComponentFashion } from "../component/component-fashion.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentWidth } from "../component/component-width.mjs";
import { useFashionDevice, useFashionTheme } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Shared props for themed icons.
 */
export interface IZIcon
  extends
    IZComponentName,
    IZComponentStyle,
    IZComponentDisplay,
    IZComponentWidth<ZSizeFixed>,
    IZComponentFashion {
  /**
   * Called when an interactive icon is activated by pointer or keyboard.
   */
  onClick?: (event: MouseEvent | KeyboardEvent) => void;
  /**
   * Content to show in the icon's tooltip.
   */
  tooltip?: ReactNode;
}

const IconSizeChart = createSizeChartFixedCss(
  createSizeChartFixedGeometric(2, 1),
  "rem",
);

/**
 * Builds the shared responsive styles for an icon.
 *
 * @param props -
 *        The props that control display, size, colors, and interactivity.
 * @returns
 *        The generated CSS class name.
 */
export function useIconStyles(props: IZIcon) {
  const { inherit } = useFashionTheme();
  const device = useFashionDevice();
  const {
    width = ZSizeFixed.Small,
    fashion,
    onClick,
    display = "inline-block",
  } = props;
  const _width = new ZDeviceValues(width, ZSizeFixed.Small);
  const picker = new ZColorPicker(firstDefined(inherit, fashion));

  // Note that if you're using font-awesome, you have to set --fa-display
  // to change it.
  return useCss(css`
    & {
      --fa-display: ${display};
      display: ${display};

      color: ${picker.idle.background};
      cursor: ${onClick ? "pointer" : "inherit"};
      font-size: ${IconSizeChart[_width.xl]};
    }

    &:hover {
      color: ${onClick ? picker.hover.foreground : undefined};
    }

    ${device.break(ZSizeFixed.Large)} {
      & {
        font-size: ${IconSizeChart[_width.lg]};
      }
    }

    ${device.break(ZSizeFixed.Medium)} {
      & {
        font-size: ${IconSizeChart[_width.md]};
      }
    }

    ${device.break(ZSizeFixed.Small)} {
      & {
        font-size: ${IconSizeChart[_width.sm]};
      }
    }

    ${device.break(ZSizeFixed.ExtraSmall)} {
      & {
        font-size: ${IconSizeChart[_width.xs]};
      }
    }
  `);
}

/**
 * Loads an icon provider stylesheet into the document if a link to it does not already exist.
 *
 * @param provider -
 *        The stylesheet URL.
 */
export function useIconProvider(provider: string) {
  const dom = document;

  useEffect(() => {
    const exists = dom.querySelector(`link[href="${provider}"]`);

    if (!exists) {
      const link = dom.createElement("link");
      link.rel = "stylesheet";
      link.href = provider;
      dom.head.appendChild(link);
    }
  }, [dom, provider]);
}
