# Void Sizes

[Back to Fashion Tailor](../../README.md)

Represent the absence of size and convert it to a zero value.

## Exports

| Export                                                      | Kind       | Description                                         |
| ----------------------------------------------------------- | ---------- | --------------------------------------------------- |
| [`createSizeChartVoidCss`](./size-chart-void-css.mts#L14)   | Function   | Creates a chart mapping None to the CSS string "0". |
| [`createSizeChartVoidZero`](./size-chart-void-zero.mts#L10) | Function   | Creates a chart mapping None to the number 0.       |
| [`ZSizeVoid`](./size-void.mts#L4)                           | Enum       | Enum with None = "none".                            |
| [`ZSizeChartVoid`](./size-void.mts#L16)                     | Type alias | Record mapping the None size to a value.            |

Use the CSS chart for style values and the numeric chart for calculations.
Combine these charts with fixed or varied charts to support additional size
presets.

## Usage

```ts
import {
  createSizeChartVoidCss,
  createSizeChartVoidZero,
  ZSizeVoid,
} from "@zthun/fashion-tailor";

const cssSizes = createSizeChartVoidCss();
const numericSizes = createSizeChartVoidZero();
console.log(cssSizes[ZSizeVoid.None]); // "0"
console.log(numericSizes[ZSizeVoid.None]); // 0
```
