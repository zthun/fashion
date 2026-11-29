import type { ZSizeChartFixed } from "@zthun/fashion-tailor";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import type { IZFashion } from "@zthun/fashion-theme";
import { ZColorPicker } from "@zthun/fashion-theme";
import { css, cssJoinDefined, firstDefined } from "@zthun/helpful-fn";
import type { Property } from "csstype";
import type { ElementType } from "react";

import type { IZComponentCompact } from "../component/component-compact.mjs";
import type { IZComponentDomEvents } from "../component/component-dom-events.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import {
  useFashionDevice,
  useFashionTailor,
  useFashionTheme,
} from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Shared props for the heading and text presets.
 */
export interface IZTypographyNamed
  extends
    IZComponentHierarchy,
    IZComponentCompact,
    IZComponentDomEvents<HTMLElement>,
    IZComponentStyle {
  /**
   * The element or component to render.
   */
  Element?: ElementType;
  /**
   * The color scheme used for the text.
   */
  fashion?: IZFashion;
  /**
   * The identifier exposed through the data-name attribute.
   */
  name?: string;
}

/**
 * Named weights from thin (100) to black (900).
 */
export type FontWeight =
  "thin" | "light" | "regular" | "medium" | "bold" | "black";

/**
 * Props for responsive text with configurable size, weight, and transformation.
 */
export interface IZTypography extends IZTypographyNamed {
  /**
   * The text size preset.
   */
  size?: ZSizeFixed;
  /**
   * The text weight preset.
   */
  weight?: FontWeight;
  /**
   * The CSS text transformation, such as uppercase.
   */
  transform?: Property.TextTransform;
}

const PointChart: ZSizeChartFixed<string> = {
  xs: "0.9rem",
  sm: "1rem",
  md: "1.3rem",
  lg: "2rem",
  xl: "2.5rem",
};

const WeightChart: Record<FontWeight, number> = {
  thin: 100,
  light: 300,
  regular: 400,
  medium: 500,
  bold: 700,
  black: 900,
};

/**
 * Creates responsive text styles from the active theme, tailor, and device.
 *
 * @param props -
 *        The typography and color settings.
 * @returns
 *        The generated CSS class name.
 */
export function useTypographyCss(props: IZTypography) {
  const { inherit } = useFashionTheme();

  const tailor = useFashionTailor();
  const device = useFashionDevice();

  const { compact, fashion, size, transform, weight } = props;

  const picker = new ZColorPicker(firstDefined(inherit, fashion));
  const _weight = firstDefined("regular", weight);
  const _size = firstDefined(ZSizeFixed.Medium, size);

  return useCss(css`
    & {
      color: ${picker.idle.foreground};
      font-family: Roboto, Arial, sans-serif;
      font-weight: ${WeightChart[_weight]};
      font-size: calc(${PointChart[_size]} * 1.2);
      margin: 0;
      margin-bottom: ${compact ? 0 : tailor.gap(ZSizeFixed.Medium)};
      text-transform: ${transform};
    }

    ${device.break(ZSizeFixed.Large)} {
      & {
        font-size: calc(${PointChart[_size]} * 1.15);
      }
    }

    ${device.break(ZSizeFixed.Medium)} {
      & {
        font-size: calc(${PointChart[_size]} * 1.1);
      }
    }

    ${device.break(ZSizeFixed.Small)} {
      & {
        font-size: calc(${PointChart[_size]} * 1.05);
      }
    }

    ${device.break(ZSizeFixed.ExtraSmall)} {
      & {
        font-size: ${PointChart[_size]};
      }
    }
  `);
}

/**
 * Renders themed text with a configurable element, size, and weight.
 *
 * @param props -
 *        The text, element, and appearance props.
 */
export function Typography(props: IZTypography) {
  const {
    Element = "div",
    children,
    className,
    compact,
    fashion,
    name,
    size,
    transform,
    weight,
    ...dom
  } = props;

  const _className = useTypographyCss(props);

  return (
    <Element
      {...dom}
      className={cssJoinDefined("ZTypography-root", className, _className)}
      data-compact={compact}
      data-fashion={fashion?.name}
      data-name={name}
      data-size={size}
      data-weight={weight}
      data-transform={transform}
    >
      {children}
    </Element>
  );
}

/**
 * Renders the level-one heading preset.
 */
export const ZH1 = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="h1"
    {...props}
    className={cssJoinDefined("ZH1-root", className)}
    size={ZSizeFixed.ExtraLarge}
    weight="black"
  />
);

/**
 * Renders the level-two heading preset.
 */
export const ZH2 = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="h2"
    {...props}
    className={cssJoinDefined("ZH2-root", className)}
    size={ZSizeFixed.Large}
    weight="black"
  />
);

/**
 * Renders the level-three heading preset.
 */
export const ZH3 = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="h3"
    {...props}
    className={cssJoinDefined("ZH3-root", className)}
    size={ZSizeFixed.Medium}
    weight="black"
  />
);

/**
 * Renders the level-four heading preset.
 */
export const ZH4 = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="h4"
    {...props}
    className={cssJoinDefined("ZH4-root", className)}
    size={ZSizeFixed.Medium}
    weight="medium"
  />
);

/**
 * Renders the uppercase level-five heading preset.
 */
export const ZH5 = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="h5"
    {...props}
    className={cssJoinDefined("ZH5-root", className)}
    size={ZSizeFixed.Small}
    transform="uppercase"
    weight="bold"
  />
);

/**
 * Renders the uppercase level-six heading preset.
 */
export const ZH6 = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="h6"
    {...props}
    className={cssJoinDefined("ZH6-root", className)}
    size={ZSizeFixed.Small}
    transform="uppercase"
    weight="medium"
  />
);

/**
 * Renders the regular-weight paragraph preset.
 */
export const ZParagraph = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="p"
    {...props}
    className={cssJoinDefined("ZParagraph-root", className)}
    size={ZSizeFixed.Small}
    weight="regular"
  />
);

/**
 * Renders the extra-small caption preset.
 */
export const ZCaption = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="sub"
    {...props}
    className={cssJoinDefined("ZCaption-root", className)}
    size={ZSizeFixed.ExtraSmall}
    weight="regular"
  />
);

/**
 * Renders the bold subtitle preset.
 */
export const ZSubtitle = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="sub"
    {...props}
    className={cssJoinDefined("ZSubtitle-root", className)}
    size={ZSizeFixed.Small}
    weight="bold"
  />
);

/**
 * Renders the uppercase button text preset.
 */
export const ZButtonText = ({ className, ...props }: IZTypographyNamed) => (
  <Typography
    Element="div"
    {...props}
    className={cssJoinDefined("ZButtonText-root", className)}
    size={ZSizeFixed.Small}
    weight="bold"
    transform="uppercase"
  />
);
