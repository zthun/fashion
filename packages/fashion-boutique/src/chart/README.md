# Chart

[Back to Fashion Boutique](../../README.md)

Display progress as a portion of a total using a named data point.

## Exports

| Export                                        | Kind      | Description                                                                |
| --------------------------------------------- | --------- | -------------------------------------------------------------------------- |
| [`ZChartProgress`](./chart-progress.tsx#L39)  | Function  | Displays a data point as a progress bar using its current value and total. |
| [`ZDataPointBuilder`](./data-point.mts#L28)   | Class     | Builds a point with coordinates, a name, and an optional fashion.          |
| [`IZChart`](./chart.mts#L8)                   | Interface | Shared props for a chart.                                                  |
| [`IZChartProgress`](./chart-progress.tsx#L30) | Interface | Props for rendering chart points as progress bars.                         |
| [`IZDataPoint`](./data-point.mts#L6)          | Interface | Data point with x, y, name, and fashion.                                   |
| [`ZChartComponentModel`](./chart.cm.mts#L10)  | Class     | Represents the component model for a chart.                                |

Despite its plural name, `points` accepts one point in `ZChartProgress`. Use a
positive `y` total; the displayed percentage is `x / y * 100`.

## Usage

```tsx
import { ZChartProgress, ZDataPointBuilder } from "@zthun/fashion-boutique";

const progress = new ZDataPointBuilder(3, 10).name("Tasks completed").build();
export function TaskProgress() {
  return <ZChartProgress points={progress} />;
}
```
