# Visibility

[Back to Fashion Boutique](../../README.md)

Conditionally render React children using a boolean or a breakpoint-specific
condition.

## Exports

| Export                             | Kind      | Description                                     |
| ---------------------------------- | --------- | ----------------------------------------------- |
| [`ZHidden`](./hidden.mts)          | Function  | Renders children when `on` resolves to `false`. |
| [`ZVisible`](./visible.mts)        | Function  | Renders children when `on` resolves to `true`.  |
| [`IZVisibility`](./visibility.mts) | Interface | Props shared by both visibility components.     |

Pass a boolean to apply the same condition at every size. For responsive
conditions, set `xl` as the default and override smaller sizes as needed.
Missing overrides inherit from the next larger size. Both components render
children directly when shown and return `null` when hidden, unmounting their
children if the condition changes. See [Device](../device/README.md) for
breakpoint resolution.

## Usage

```tsx
import { ZHidden, ZVisible } from "@zthun/fashion-boutique";

export function ResponsiveHeading() {
  const compact = { xl: false, sm: true };

  return (
    <>
      <ZVisible on={compact}>Account</ZVisible>
      <ZHidden on={compact}>Account settings</ZHidden>
    </>
  );
}
```
