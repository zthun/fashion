import { ZSizeFixed } from "@zthun/fashion-tailor";
import { cssJoinDefined } from "@zthun/helpful-fn";

import type { IZComponentDisplay } from "../component/component-display.mjs";
import type { IZComponentFashion } from "../component/component-fashion.mjs";
import type { IZComponentHeight } from "../component/component-height.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentValueReadonly } from "../component/component-value.mjs";
import type { IZComponentWidth } from "../component/component-width.mjs";
import { ZIconFontAwesome } from "../icon/icon-font-awesome.js";
import { ZImage } from "../image/image.js";
import type { IZAvatarDescriptor } from "./avatar-descriptor.mjs";
import { isAvatarFontAwesome } from "./avatar-font-awesome.mjs";
import { isAvatarImage } from "./avatar-image.mjs";

/**
 * Props for displaying an image or Font Awesome avatar.
 */
export interface IZAvatar
  extends
    IZComponentValueReadonly<IZAvatarDescriptor>,
    IZComponentWidth<ZSizeFixed>,
    IZComponentHeight<ZSizeFixed>,
    IZComponentFashion,
    IZComponentDisplay,
    IZComponentStyle {}

/**
 * Renders an avatar from a descriptor, or an empty container when no descriptor is recognized.
 *
 * @param props -
 *        The descriptor and its display, sizing, and styling props.
 */
export function ZAvatar({
  className,
  display,
  fashion,
  value,
  width = ZSizeFixed.Medium,
  height = ZSizeFixed.Medium,
}: IZAvatar) {
  // TODO: This breaks the open close principle.  Will fix later.
  if (isAvatarImage(value)) {
    return (
      <ZImage
        className={cssJoinDefined("ZAvatar-root", className)}
        src={value.src}
        height={height}
        width={width}
        display={display}
        fit="scale-down"
      />
    );
  }

  if (isAvatarFontAwesome(value)) {
    return (
      <ZIconFontAwesome
        className={cssJoinDefined("ZAvatar-root", className)}
        name={value?.name}
        family={value?.family}
        animation={value?.animation}
        style={value?.style}
        width={width}
        fashion={fashion}
        display={display}
      />
    );
  }

  return <div className={cssJoinDefined("ZAvatar-root", className)} />;
}
