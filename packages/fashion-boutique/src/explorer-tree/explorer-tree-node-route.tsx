import { ZSizeFixed } from "@zthun/fashion-tailor";
import { cssJoinDefined } from "@zthun/helpful-fn";

import { ZAvatar } from "../avatar/avatar.js";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentValueReadonly } from "../component/component-value.mjs";
import type { IZRoute } from "../route/route.mjs";
import { useNavigate } from "../router/router-dom.mjs";
import type { ZRouteMatchStrategy } from "../router/use-route-matcher.mjs";
import { useRouteMatcher } from "../router/use-route-matcher.mjs";
import { ZExplorerTreeNode } from "./explorer-tree-node.js";

/**
 * Properties for the {@link ZExplorerTreeNodeRoute} component.
 */
export interface IZExplorerTreeNodeRoute
  extends Required<IZComponentValueReadonly<IZRoute>>, IZComponentStyle {
  /**
   * Controls how the current pathname is compared with the route path. Defaults to prefix matching.
   */
  matchStrategy?: ZRouteMatchStrategy;
}

/**
 * Renders a navigation leaf from an {@link IZRoute} descriptor.
 *
 * The leaf uses the route's avatar and name, highlights when the current
 * pathname matches, and navigates to the route on activation.
 *
 * @param props -
 *        The route descriptor, match strategy, and optional CSS class.
 */
export function ZExplorerTreeNodeRoute({
  className,
  value,
  matchStrategy,
}: IZExplorerTreeNodeRoute) {
  const { avatar, name, path } = value;
  const isMatch = useRouteMatcher();
  const navigate = useNavigate();

  return (
    <ZExplorerTreeNode
      className={cssJoinDefined("ZExplorerTreeNodeRoute-root", className)}
      avatar={
        <ZAvatar
          value={avatar}
          width={ZSizeFixed.ExtraSmall}
          height={ZSizeFixed.ExtraSmall}
          display="block"
        />
      }
      heading={name}
      highlight={isMatch([path], { strategy: matchStrategy })}
      onActivate={() => navigate(path)}
    />
  );
}
