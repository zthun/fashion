# Varied Sizes

[Back to Fashion Tailor](../../README.md)

Describe dimensions that depend on available space or content.

## Exports

| Export                                                        | Kind       | Description                                                    |
| ------------------------------------------------------------- | ---------- | -------------------------------------------------------------- |
| [`createSizeChartVariedCss`](./size-chart-varied-css.mts#L11) | Function   | Maps Default to auto, Fit to fit-content, and Full to 100%.    |
| [`ZSizeVaried`](./size-varied.mts#L4)                         | Enum       | Enum with Default = "default", Fit = "fit", and Full = "full". |
| [`ZSizeChartVaried`](./size-varied.mts#L23)                   | Type alias | Record mapping each varied size to a value.                    |

The CSS chart is useful for width and height declarations. Individual components
or utilities may give a size a different meaning; for example, the default
tailor maps Full rounding to `50%`.

## Usage

```ts
import { createSizeChartVariedCss, ZSizeVaried } from "@zthun/fashion-tailor";

const dimensions = createSizeChartVariedCss();
console.log(dimensions[ZSizeVaried.Default]); // "auto"
console.log(dimensions[ZSizeVaried.Fit]); // "fit-content"
console.log(dimensions[ZSizeVaried.Full]); // "100%"

const style = { width: dimensions[ZSizeVaried.Full] };
```
