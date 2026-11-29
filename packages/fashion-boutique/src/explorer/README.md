# Explorer

[Back to Fashion Boutique](../../README.md)

Lay out an application with a collapsible navigation sidebar and a main content
area. On smaller screens, the expanded sidebar overlays the content and a
backdrop lets users close it.

## Exports

| Export                                            | Kind      | Description                                                                                           |
| ------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| [`ZExplorer`](./explorer.tsx#L49)                 | Function  | Renders main content alongside a collapsible navigation sidebar.                                      |
| [`ZExplorerContext`](./use-explorer.mts#L21)      | Constant  | Provides the Explorer sidebar state and control to descendants.                                       |
| [`useExplorer`](./use-explorer.mts#L25)           | Function  | Reads the nearest Explorer sidebar state and control. Outside an Explorer it returns an empty object. |
| [`IZExplorer`](./explorer.tsx#L27)                | Interface | Props for an application layout with a collapsible sidebar.                                           |
| [`IZExplorerApi`](./use-explorer.mts#L6)          | Interface | The Explorer sidebar state and control exposed to descendants.                                        |
| [`ZExplorerComponentModel`](./explorer.cm.mts#L8) | Class     | Inspects the Explorer layout and controls the sidebar in component tests.                             |

The sidebar starts collapsed by default. To control it from a parent, set
`expanded` and update it in `onExpandedChange`. Descendants can use
`useExplorer()` to read the state and call `toggle()` or `toggle(true)`.

Use [Explorer Tree](../explorer-tree/README.md) to organize sidebar content into
branches and navigation leaves.

## Usage

```tsx
import { ZExplorer, ZLink } from "@zthun/fashion-boutique";

export function Layout() {
  return (
    <ZExplorer sidebar={<ZLink href="#/settings" label="Settings" />}>
      <h1>Settings</h1>
    </ZExplorer>
  );
}
```
