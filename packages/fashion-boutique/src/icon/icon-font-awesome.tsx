import { cssJoinDefined } from "@zthun/helpful-fn";
import { useKeyboardActivate } from "@zthun/helpful-react";

import type { IZIcon } from "./icon.mjs";
import { useIconProvider, useIconStyles } from "./icon.mjs";

/**
 * The stylesheet URL for the Font Awesome provider.
 */
export const ZIconFontAwesomeProvider =
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
/**
 * The vendor identifier for Font Awesome icons.
 */
export const ZIconFontAwesomeVendor = "font-awesome";

/**
 * Props for selecting and styling a Font Awesome icon.
 */
export interface IZIconFontAwesome extends IZIcon {
  /**
   * The optional Font Awesome animation class.
   */
  animation?:
    "beat" | "fade" | "beat-fade" | "bounce" | "flip" | "shake" | "spin";
  /**
   * The Font Awesome icon family.
   */
  family?: "classic" | "sharp" | "brands";
  /**
   * The Font Awesome icon style.
   */
  style?: "solid" | "regular" | "duotone" | "light" | "thin";
}

/**
 * Renders an icon from the Font Awesome stylesheet.
 *
 * @param props -
 *        The icon name, appearance, and interaction props.
 */
export function ZIconFontAwesome(props: IZIconFontAwesome) {
  const {
    name,
    className,
    animation,
    family = "classic",
    style = "solid",
    onClick,
    fashion,
  } = props;
  const _className = useIconStyles(props);
  useIconProvider(ZIconFontAwesomeProvider);
  const { onKey, tabIndex } = useKeyboardActivate(onClick);
  const _animation = animation ? `fa-${animation}` : undefined;

  return (
    <span
      className={cssJoinDefined(
        "ZIcon-root",
        "ZIcon-font-awesome",
        `fa-${family}`,
        `fa-${style}`,
        `fa-${name}`,
        _animation,
        className,
        _className,
      )}
      onClick={onClick}
      onKeyDown={onKey}
      tabIndex={tabIndex}
      data-fashion={fashion?.name}
      data-family={family}
      data-style={style}
      data-name={name}
      data-vendor={ZIconFontAwesomeVendor}
    />
  );
}
