# Typography

[Back to Fashion Boutique](../../README.md)

Display headings and text with consistent sizes, weights, and theme colors.

## Exports

| Export                                                | Kind       | Description                                                                   |
| ----------------------------------------------------- | ---------- | ----------------------------------------------------------------------------- |
| [`useTypographyCss`](./typography.tsx#L92)            | Function   | Shared typography styles.                                                     |
| [`Typography`](./typography.tsx#L147)                 | Function   | Renders themed text with a configurable element, size, and weight.            |
| [`ZH1`](./typography.tsx#L182)                        | Function   | Renders the level-one heading preset.                                         |
| [`ZH2`](./typography.tsx#L195)                        | Function   | Renders the level-two heading preset.                                         |
| [`ZH3`](./typography.tsx#L208)                        | Function   | Renders the level-three heading preset.                                       |
| [`ZH4`](./typography.tsx#L221)                        | Function   | Renders the level-four heading preset.                                        |
| [`ZH5`](./typography.tsx#L234)                        | Function   | Renders the uppercase level-five heading preset.                              |
| [`ZH6`](./typography.tsx#L248)                        | Function   | Renders the uppercase level-six heading preset.                               |
| [`ZParagraph`](./typography.tsx#L262)                 | Function   | Renders the regular-weight paragraph preset.                                  |
| [`ZCaption`](./typography.tsx#L275)                   | Function   | Renders the extra-small caption preset.                                       |
| [`ZSubtitle`](./typography.tsx#L288)                  | Function   | Renders the bold subtitle preset.                                             |
| [`ZButtonText`](./typography.tsx#L301)                | Function   | Renders the uppercase button text preset.                                     |
| [`IZTypographyNamed`](./typography.tsx#L23)           | Interface  | Shared props for the heading and text presets.                                |
| [`FontWeight`](./typography.tsx#L46)                  | Type alias | Named weights from thin (100) to black (900).                                 |
| [`IZTypography`](./typography.tsx#L52)                | Interface  | Props for responsive text with configurable size, weight, and transformation. |
| [`ZTypographyComponentModel`](./typography.cm.mts#L6) | Class      | Gets the component model for the text color component.                        |

`Element` overrides the rendered tag, and `compact` removes spacing. The general
`Typography` component also accepts `size`, `weight`, and `transform`. Caption
and subtitle presets render a `sub` element; button text renders a `div`.

## Usage

```tsx
import { Typography, ZCaption, ZH1, ZParagraph } from "@zthun/fashion-boutique";

export function Article() {
  return (
    <>
      <ZH1>Getting started</ZH1>
      <ZParagraph>A short introduction to the application.</ZParagraph>
      <Typography Element="strong" weight="bold">
        Remember to save your work.
      </Typography>
      <ZCaption>Last updated today</ZCaption>
    </>
  );
}
```
