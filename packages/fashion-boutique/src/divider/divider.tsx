import { css, cssJoinDefined } from "@zthun/helpful-fn";

import type { IZComponentCompact } from "../component/component-compact.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import { useFashionTailor } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Props for a horizontal divider with optional compact spacing.
 */
export interface IZDivider extends IZComponentStyle, IZComponentCompact {}

/**
 * Renders a horizontal rule with spacing from the active tailor.
 *
 * @param props -
 *        The optional CSS class and compact spacing flag.
 */
export function ZDivider(props: IZDivider) {
  const tailor = useFashionTailor();
  const { className, compact } = props;

  const _className = useCss(css`
    & {
      color: inherit;
      margin: ${compact ? 0 : tailor.gap()};
      margin-left: 0;
      margin-right: 0;
    }
  `);

  return (
    <hr className={cssJoinDefined("ZDivider-root", _className, className)} />
  );
}
