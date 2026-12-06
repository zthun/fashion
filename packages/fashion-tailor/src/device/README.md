# Device

[Back to Fashion Tailor](../../README.md)

Define responsive breakpoints and resolve values for different device sizes.

## Exports

| Export                                     | Kind       | Description                                                                             |
| ------------------------------------------ | ---------- | --------------------------------------------------------------------------------------- |
| [`ZFashionDevice`](./device.mts#L22)       | Class      | Provides default numeric widths and generates max-width media queries.                  |
| [`isDeviceValues`](./device-value.mts#L42) | Function   | Checks whether a value has its own xl property.                                         |
| [`ZDeviceValues`](./device-value.mts#L51)  | Class      | Resolves a scalar or breakpoint-specific values into all five sizes.                    |
| [`IZFashionDevice`](./device.mts#L7)       | Interface  | Numeric maximum widths keyed by device size and a `break(size)` method.                 |
| [`IZDeviceValues`](./device-value.mts#L6)  | Interface  | Breakpoint values with a required xl default and optional lg, md, sm, and xs overrides. |
| [`ZDeviceValue`](./device-value.mts#L32)   | Type alias | Type accepting a scalar value or an IZDeviceValues object.                              |

`ZDeviceValues` fills missing values from the next larger size: `lg` falls back
to `xl`, `md` to `lg`, and so on. A scalar applies to every size; a nullish
scalar uses the constructor's fallback.

Read the width in pixels with `device[size]` or named properties such as
`device.md`. The default chart returns `600` for `xs`, `900` for `sm`, `1200`
for `md`, `1536` for `lg`, and `Infinity` for `xl`. To supply custom widths and
media queries, implement `IZFashionDevice`.

When upgrading from `v15.1.0`, use `device[size]` for numeric widths and
`device.break(size)` for complete media queries. The former `breakpoints`
property was removed.

The current `ZFashionDevice.break()` implementation emits `600px` for `xs`,
`sm`, `md`, and `lg`. Use the numeric properties when you need the width from
the chart. For CSS, use `xl` as the base style without a media query.

## Usage

```ts
import {
  ZDeviceValues,
  ZFashionDevice,
  ZSizeFixed,
  isDeviceValues,
} from "@zthun/fashion-tailor";

const widths = new ZDeviceValues(
  { xl: "50rem", md: "30rem", xs: "100%" },
  "auto",
);
console.log(widths.lg); // "50rem"
console.log(widths.sm); // "30rem"
console.log(widths.xs); // "100%"
console.log(isDeviceValues({ xl: "50rem" })); // true

const device = new ZFashionDevice();
console.log(device[ZSizeFixed.Small]); // 900
console.log(device.break(ZSizeFixed.ExtraSmall));
// "@media only screen and (max-width: 600px)"
```
