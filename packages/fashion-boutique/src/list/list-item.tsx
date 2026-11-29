import { ZSizeFixed } from "@zthun/fashion-tailor";
import { css, cssJoinDefined } from "@zthun/helpful-fn";
import type { Property } from "csstype";

import type { IZComponentCompact } from "../component/component-compact.mjs";
import type { IZComponentDomEvents } from "../component/component-dom-events.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import { useFashionTailor } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Props for a list item with optional highlighting and interactive styling.
 */
export interface IZListItem
  extends
    IZComponentName,
    IZComponentStyle,
    IZComponentHierarchy,
    IZComponentCompact,
    IZComponentDomEvents<HTMLLIElement> {
  /**
   * The CSS cursor shown over the item.
   */
  cursor?: Property.Cursor;
  /**
   * Enables interaction styling for the item.
   */
  interactive?: boolean;
  /**
   * Applies the selected appearance to the item.
   */
  highlight?: boolean;
}

/**
 * Renders one item in a themed list.
 *
 * @param props -
 *        The item content, appearance, and DOM events.
 */
export function ZListItem(props: IZListItem) {
  const tailor = useFashionTailor();
  const {
    children,
    className,
    compact,
    cursor,
    interactive,
    name,
    highlight,
    ...dom
  } = props;

  const py = compact
    ? tailor.gap(ZSizeFixed.ExtraSmall)
    : tailor.gap(ZSizeFixed.Small);
  const px = compact
    ? tailor.gap(ZSizeFixed.ExtraSmall)
    : tailor.gap(ZSizeFixed.Large);

  const _className = useCss(css`
    & {
      box-sizing: border-box;
      cursor: ${cursor};
      padding: ${py} ${px};
      width: 100%;
    }
  `);

  return (
    <li
      {...dom}
      className={cssJoinDefined("ZListItem-root", _className, className)}
      data-name={name}
      data-interactive={interactive}
      data-highlight={highlight}
      tabIndex={interactive ? 0 : undefined}
      role="listitem"
    >
      {children}
    </li>
  );
}
