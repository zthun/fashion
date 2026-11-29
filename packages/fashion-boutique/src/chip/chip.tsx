import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZColorPicker } from "@zthun/fashion-theme";
import {
  css,
  cssJoinDefined,
  firstDefined,
  pickDataAttributes,
  ZOrientation,
} from "@zthun/helpful-fn";

import type { IZComponentAdornment } from "../component/component-adornment.mjs";
import type { IZComponentFashion } from "../component/component-fashion.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import { ZFlex } from "../stack/flex.js";
import { ZStack } from "../stack/stack.js";
import { useFashionTailor, useFashionTheme } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Props for a compact themed label with optional adornments.
 */
export interface IZChip
  extends
    IZComponentFashion,
    IZComponentHierarchy,
    IZComponentAdornment,
    IZComponentStyle {}

/**
 * Renders a chip with a body and optional prefix and suffix.
 */
export function ZChip(props: IZChip) {
  const tailor = useFashionTailor();
  const { component } = useFashionTheme();
  const { children, className, fashion, prefix, suffix } = props;
  const picker = new ZColorPicker(firstDefined(component, fashion));

  const _className = useCss(css`
    & {
      background: ${picker.idle.background};
      border-radius: ${tailor.rounding(ZSizeFixed.Small)};
      color: ${picker.idle.contrast};
      padding: ${tailor.gap(ZSizeFixed.ExtraSmall)};
    }

    .ZChip-prefix,
    .ZChip-suffix {
      display: inline-flex;
    }
  `);

  return (
    <ZStack
      align={{ items: "center" }}
      className={cssJoinDefined("ZChip-root", _className, className)}
      data-fashion={fashion?.name}
      orientation={ZOrientation.Horizontal}
      gap={ZSizeFixed.ExtraSmall}
      {...pickDataAttributes(props)}
    >
      {prefix && <div className="ZChip-prefix">{prefix}</div>}
      <ZFlex grow={1} className="ZChip-body">
        {children}
      </ZFlex>
      {suffix && <div className="ZChip-suffix">{suffix}</div>}
    </ZStack>
  );
}
