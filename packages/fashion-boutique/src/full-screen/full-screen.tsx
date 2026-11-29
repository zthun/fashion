import { css, cssJoinDefined } from "@zthun/helpful-fn";

import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import { useFashionTailor } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";

/**
 * Fills the nearest positioned ancestor with a padded content region.
 *
 * @param props -
 *        The child content to render.
 */
export function ZFullScreen(props: IZComponentHierarchy) {
  const tailor = useFashionTailor();
  const { children } = props;

  const _className = useCss(css`
    & {
      padding: ${tailor.gap()};
      position: absolute;
      inset: 0;
    }
  `);

  return (
    <div className={cssJoinDefined("ZFullScreen-root", _className)}>
      {children}
    </div>
  );
}
