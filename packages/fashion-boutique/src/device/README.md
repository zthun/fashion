# Device

[Back to Fashion Boutique](../../README.md)

Read the current device size and resolve responsive values in React components.

## Exports

| Export                                     | Kind | Description                                                  |
| ------------------------------------------ | ---- | ------------------------------------------------------------ |
| [`useDeviceWidth`](./use-device-width.mts) | Hook | Returns the device size for the current layout viewport.     |
| [`useDeviceValue`](./use-device-value.mts) | Hook | Resolves a uniform value or breakpoint overrides for a size. |

`useDeviceWidth()` selects the first size whose maximum width includes the
viewport. Resize events trigger an update when the size changes. Server
rendering and initial hydration classify a width of `0`, which is `xs` with the
default breakpoint chart. To supply a custom chart, use
[`ZFashionDeviceContext`](../theme/README.md).

`useDeviceValue()` accepts a scalar or an object with a required `xl` default
and optional smaller overrides. Missing overrides inherit from the next larger
size. A nullish value resolves to the supplied fallback, or `undefined` when the
fallback is omitted.

## Usage

```tsx
import { useDeviceValue, useDeviceWidth } from "@zthun/fashion-boutique";

export function ResponsiveLabel() {
  const size = useDeviceWidth();
  const label = useDeviceValue(size, { xl: "Account settings", sm: "Account" });

  return <span>{label}</span>;
}
```
