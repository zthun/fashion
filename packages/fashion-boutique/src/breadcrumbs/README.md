# Breadcrumbs

[Back to Fashion Boutique](../../README.md)

Build a breadcrumb trail from the current router pathname.

## Exports

| Export                                                    | Kind      | Description                                            |
| --------------------------------------------------------- | --------- | ------------------------------------------------------ |
| [`ZBreadcrumbsLocation`](./breadcrumbs-location.tsx#L42)  | Function  | Splits the current pathname into linked segments.      |
| [`IZBreadcrumbs`](./breadcrumbs.mts#L7)                   | Interface | Shared breadcrumb props and onPathSelected callback.   |
| [`IZBreadcrumbsLocation`](./breadcrumbs-location.tsx#L15) | Interface | Props including an optional home entry.                |
| [`ZBreadcrumbsComponentModel`](./breadcrumbs.cm.mts#L8)   | Class     | Represents a component model a ZBreadcrumbs component. |

Render inside a router. Links use hash paths; `onPathSelected` receives the
selected href, including `#`.

## Usage

```tsx
import { ZBreadcrumbsLocation, ZRouter } from "@zthun/fashion-boutique";

export function App() {
  return (
    <ZRouter>
      <ZBreadcrumbsLocation home={{ name: "Home", path: "/" }} />
    </ZRouter>
  );
}
```
