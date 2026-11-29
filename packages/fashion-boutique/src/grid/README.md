# Grid

[Back to Fashion Boutique](../../README.md)

Arrange content using CSS Grid, responsive spans, or a twelve-column newspaper
layout.

## Exports

| Export                                    | Kind       | Description                                                                 |
| ----------------------------------------- | ---------- | --------------------------------------------------------------------------- |
| [`ZGrid`](./grid.tsx#L64)                 | Function   | Represents a layout that lines up items using CSS Grid.                     |
| [`ZGridSpan`](./grid-span.tsx#L39)        | Function   | Places content across the configured CSS grid lines.                        |
| [`ZNewspaper`](./newspaper.tsx#L43)       | Function   | Renders content within an inclusive column range in a twelve-column layout. |
| [`IZGrid`](./grid.tsx#L22)                | Interface  | Props for arranging children in a responsive CSS grid.                      |
| [`IZGridSpan`](./grid-span.tsx#L14)       | Interface  | Props for setting a grid item's responsive start and end lines.             |
| [`ZNewspaperColumn`](./newspaper.tsx#L14) | Type alias | A column number in the twelve-column newspaper grid.                        |
| [`ZNewspaperRange`](./newspaper.tsx#L18)  | Type alias | The inclusive first and last columns for the content.                       |
| [`IZNewspaper`](./newspaper.tsx#L23)      | Interface  | Props for positioning content in a twelve-column grid.                      |

`columns` and `gap` can vary by device using an object with an `xl` default and
smaller breakpoint overrides. Newspaper ranges use column numbers from 1 to 12.

## Usage

```tsx
import { ZGrid, ZGridSpan, ZNewspaper } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

export function Layout() {
  return (
    <>
      <ZGrid columns={{ xl: "1fr 1fr", xs: "1fr" }} gap={ZSizeFixed.Small}>
        <div>First column</div>
        <div>Second column</div>
        <ZGridSpan columnStart={1} columnEnd={-1}>
          Full-width footer
        </ZGridSpan>
      </ZGrid>
      <ZNewspaper range={{ xl: [3, 10], xs: [1, 12] }}>
        Article content
      </ZNewspaper>
    </>
  );
}
```
