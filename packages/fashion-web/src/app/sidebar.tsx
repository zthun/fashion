import {
  ZAvatar,
  ZExplorerTreeNode,
  ZExplorerTreeNodeRoute,
  ZFlex,
  ZStack,
} from "@zthun/fashion-boutique";
import { ZSizeFixed, ZSizeVaried } from "@zthun/fashion-tailor";

import {
  ZFashionRouteAllComponents,
  ZFashionRouteBoutique,
  ZFashionRouteHome,
  ZFashionRouteTheme,
} from "../routes.mjs";

/**
 * Renders the demo sidebar with links to the theme and component examples.
 */
export function ZFashionSidebar() {
  return (
    <ZStack height={ZSizeVaried.Full} gap={ZSizeFixed.Medium}>
      <ZExplorerTreeNode
        nonInteractive
        avatar={
          <ZAvatar
            value={ZFashionRouteHome.avatar}
            height={ZSizeFixed.Small}
            width={ZSizeFixed.Small}
          />
        }
        heading={ZFashionRouteHome.name}
      />
      <ZFlex grow={1}>
        <ZExplorerTreeNodeRoute value={ZFashionRouteTheme} />
        <ZExplorerTreeNode
          avatar={
            <ZAvatar
              value={ZFashionRouteBoutique.avatar}
              width={ZSizeFixed.Small}
              height={ZSizeFixed.Small}
            />
          }
          heading={ZFashionRouteBoutique.name}
        >
          {ZFashionRouteAllComponents.map((c) => (
            <ZExplorerTreeNodeRoute value={c} key={c.path} />
          ))}
        </ZExplorerTreeNode>
      </ZFlex>
    </ZStack>
  );
}
