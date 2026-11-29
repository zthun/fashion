# Link

[Back to Fashion Boutique](../../README.md)

Display a themed anchor with a text or React node label.

## Exports

| Export                                    | Kind      | Description                                                      |
| ----------------------------------------- | --------- | ---------------------------------------------------------------- |
| [`ZLink`](./link.tsx#L43)                 | Function  | Renders a themed anchor with text or React content as its label. |
| [`IZLink`](./link.tsx#L17)                | Interface | Props for a themed anchor.                                       |
| [`ZLinkComponentModel`](./link.cm.mts#L6) | Class     | Represents a component model for a ZLink component.              |

Use `label` for the link content. For routes under `ZRouter`, use hash hrefs
such as `#/projects`.

## Usage

```tsx
import { ZLink } from "@zthun/fashion-boutique";

export function Navigation() {
  return <ZLink href="#/projects" label="View projects" />;
}
```
