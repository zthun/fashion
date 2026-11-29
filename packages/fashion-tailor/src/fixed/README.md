# Fixed Sizes

[Back to Fashion Tailor](../../README.md)

Map fixed size presets to numeric scales and CSS dimensions.

## Exports

| Export                                                                    | Kind       | Description                                                                                    |
| ------------------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------- |
| [`createSizeChartFixedArithmetic`](./size-chart-fixed-arithmetic.mts#L18) | Function   | Adds an increment at each size, starting at xs.                                                |
| [`createSizeChartFixedCss`](./size-chart-fixed-css.mts#L15)               | Function   | Appends rem, px, or em units to a numeric chart.                                               |
| [`createSizeChartFixedFibonacci`](./size-chart-fixed-fibonacci.mts#L17)   | Function   | Uses the sum of the previous two values for each successive size.                              |
| [`createSizeChartFixedGeometric`](./size-chart-fixed-geometric.mts#L15)   | Function   | Multiplies by a ratio at each size, starting at xs.                                            |
| [`ZSizeFixed`](./size-fixed.mts#L11)                                      | Enum       | Enum with ExtraSmall = "xs", Small = "sm", Medium = "md", Large = "lg", and ExtraLarge = "xl". |
| [`ZSizeChartFixed`](./size-fixed.mts#L37)                                 | Type alias | Record mapping each fixed size to a value.                                                     |

Arithmetic charts take `(increment, xs)`; geometric charts take `(ratio, xs)`.
Fibonacci charts take `(xs, sm)`, defaulting to `1` and `2`. Each function
returns a new chart with all five size keys.

## Usage

```ts
import {
  createSizeChartFixedArithmetic,
  createSizeChartFixedCss,
  createSizeChartFixedFibonacci,
  createSizeChartFixedGeometric,
  ZSizeFixed,
} from "@zthun/fashion-tailor";

const arithmetic = createSizeChartFixedArithmetic(4, 8);
const geometric = createSizeChartFixedGeometric(2, 1);
const fibonacci = createSizeChartFixedFibonacci();
const spacing = createSizeChartFixedCss(arithmetic, "px");

console.log(arithmetic[ZSizeFixed.Medium]); // 16
console.log(geometric[ZSizeFixed.Large]); // 8
console.log(fibonacci[ZSizeFixed.ExtraLarge]); // 8
console.log(spacing[ZSizeFixed.Small]); // "12px"
```
