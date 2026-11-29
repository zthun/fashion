# Divider

[Back to Fashion Boutique](../../README.md)

Separate sections with a horizontal rule styled from the current theme.

## Exports

| Export                           | Kind      | Description                  |
| -------------------------------- | --------- | ---------------------------- |
| [`ZDivider`](./divider.tsx#L19)  | Function  | Themed horizontal divider.   |
| [`IZDivider`](./divider.tsx#L11) | Interface | className and compact props. |

`compact` removes the divider's surrounding spacing.

## Usage

```tsx
import { ZDivider } from "@zthun/fashion-boutique";

export function Sections() {
  return (
    <>
      <p>First section</p>
      <ZDivider />
      <p>Second section</p>
    </>
  );
}
```
