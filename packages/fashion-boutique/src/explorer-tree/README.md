# Explorer Tree

[Back to Fashion Boutique](../../README.md)

Organize an [Explorer](../explorer/README.md) sidebar into collapsible branches
and selectable leaves. Use a route leaf when activation should navigate and the
current location should determine its highlight.

## Exports

| Export                                                          | Kind      | Description                                                       |
| --------------------------------------------------------------- | --------- | ----------------------------------------------------------------- |
| [`ZExplorerTreeNode`](./explorer-tree-node.tsx#L83)             | Function  | Renders a leaf or branch in an Explorer sidebar.                  |
| [`ZExplorerTreeNodeRoute`](./explorer-tree-node-route.tsx#L33)  | Function  | Renders a route descriptor as a navigation leaf.                  |
| [`IZExplorerLeafNode`](./explorer-tree-node.tsx#L23)            | Interface | Props that apply to leaf nodes in an Explorer tree.               |
| [`IZExplorerBranchNode`](./explorer-tree-node.tsx#L42)          | Interface | Props that control the expansion of branches in an Explorer tree. |
| [`IZExplorerTreeNode`](./explorer-tree-node.tsx#L57)            | Interface | Props shared by leaf and branch nodes.                            |
| [`IZExplorerTreeNodeRoute`](./explorer-tree-node-route.tsx#L16) | Interface | Props for a route descriptor and its highlight strategy.          |

A node with children acts as a branch. Activating it while the sidebar is
collapsed expands both the sidebar and the branch. A collapsed branch can show
the highlight of a selected descendant. Interactive leaves support clicks and
keyboard activation with Enter or Space.

`ZExplorerTreeNodeRoute` takes a [route descriptor](../route/README.md) and must
render inside a router. Set `matchStrategy` to `ZRouteMatchStrategy.Exact` when
the highlight should match a full pathname.

## Usage

```tsx
import {
  ZExplorer,
  ZExplorerTreeNode,
  ZExplorerTreeNodeRoute,
  ZRoute,
  ZRouteBuilder,
  ZRouteMap,
  ZRouteMatchStrategy,
  ZRouter,
} from "@zthun/fashion-boutique";

const settings = new ZRouteBuilder().path("/settings").name("Settings").build();

export function App() {
  return (
    <ZRouter>
      <ZExplorer
        sidebar={
          <ZExplorerTreeNode heading="Account">
            <ZExplorerTreeNodeRoute
              value={settings}
              matchStrategy={ZRouteMatchStrategy.Exact}
            />
          </ZExplorerTreeNode>
        }
      >
        <ZRouteMap>
          <ZRoute path={settings.path} element={<h1>Settings</h1>} />
        </ZRouteMap>
      </ZExplorer>
    </ZRouter>
  );
}
```
