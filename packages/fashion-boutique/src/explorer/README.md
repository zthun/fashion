# Explorer

[Back to Fashion Boutique](../../README.md)

Lay out an application with a collapsible navigation sidebar, an optional header
banner, and a main content area. Above `md`, the sidebar opens alongside the
main content as a drawer. At `md` or below, it opens over the content as a
flyout and a backdrop lets users close it.

## Exports

| Export                                            | Kind      | Description                                                                                           |
| ------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| [`ZExplorer`](./explorer.tsx)                     | Function  | Renders main content with a collapsible sidebar and an optional header banner.                        |
| [`ZExplorerContext`](./use-explorer.mts#L21)      | Constant  | Provides the Explorer sidebar state and control to descendants.                                       |
| [`useExplorer`](./use-explorer.mts#L25)           | Function  | Reads the nearest Explorer sidebar state and control. Outside an Explorer it returns an empty object. |
| [`IZExplorer`](./explorer.tsx)                    | Interface | Props for the sidebar, header banner, main content, and expansion controls.                           |
| [`IZExplorerApi`](./use-explorer.mts#L6)          | Interface | The Explorer sidebar state and control exposed to descendants.                                        |
| [`ZExplorerComponentModel`](./explorer.cm.mts#L8) | Class     | Inspects the Explorer layout and controls the sidebar in component tests.                             |

By default, the sidebar starts expanded above `md` and collapsed at `md` or
below. To control it from a parent, set `expanded` and update it in
`onExpandedChange`. Descendants can use `useExplorer()` to read the state and
call `toggle()` or `toggle(true)`.

Pass a `heading` to render a banner above the main content. It can contain text,
links, or other React content.

Use [Explorer Tree](../explorer-tree/README.md) to organize sidebar content into
branches and navigation leaves.

## Usage

```tsx
import { ZExplorer, ZLink } from "@zthun/fashion-boutique";

export function Layout() {
  return (
    <ZExplorer
      heading={<h1>Settings</h1>}
      sidebar={<ZLink href="#/settings" label="Settings" />}
    >
      <p>Manage your account settings.</p>
    </ZExplorer>
  );
}
```
