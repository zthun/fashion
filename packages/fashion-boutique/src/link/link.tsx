import type { IZFashion } from "@zthun/fashion-theme";
import { ZColorPicker } from "@zthun/fashion-theme";
import { css, cssJoinDefined, firstDefined } from "@zthun/helpful-fn";
import type { HTMLAttributeAnchorTarget } from "react";

import type { IZComponentDomEvents } from "../component/component-dom-events.mjs";
import type { IZComponentLabel } from "../component/component-label.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import { useFashionTheme } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";
import { ZParagraph } from "../typography/typography.js";

/**
 * Props for a themed anchor.
 */
export interface IZLink
  extends
    IZComponentStyle,
    IZComponentDomEvents<HTMLAnchorElement>,
    IZComponentName,
    IZComponentLabel {
  /**
   * The color scheme for the link and its interaction states.
   */
  fashion?: IZFashion;
  /**
   * The URL that the anchor opens.
   */
  href?: string;
  /**
   * The browsing context in which to open the URL.
   */
  target?: HTMLAttributeAnchorTarget;
}

/**
 * Renders a themed anchor with text or React content as its label.
 *
 * @param props -
 *        The destination, label, and appearance props.
 */
export function ZLink(props: IZLink) {
  const { primary } = useFashionTheme();
  const { className, name, href, fashion, label, target, ...rest } = props;
  const picker = new ZColorPicker(firstDefined(primary, fashion));

  const _className = useCss(css`
    &,
    &:visited {
      color: ${picker.idle.foreground};
      text-decoration: none;
    }

    &:active {
      color: ${picker.active.foreground};
    }

    &:hover {
      color: ${picker.hover.foreground};
    }

    &:focus {
      color: ${picker.focus.foreground};
    }
  `);

  return (
    <a
      {...rest}
      className={cssJoinDefined("ZLink-root", _className, className)}
      href={href}
      data-name={name}
      target={target}
      role="link"
      aria-label={name}
    >
      <ZParagraph Element="div" compact>
        {label}
      </ZParagraph>
    </a>
  );
}
