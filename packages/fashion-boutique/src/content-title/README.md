# Content Title

[Back to Fashion Boutique](../../README.md)

Arrange a heading, subheading, avatar, and optional surrounding content.

## Exports

| Export                                                     | Kind      | Description                                                     |
| ---------------------------------------------------------- | --------- | --------------------------------------------------------------- |
| [`ZContentTitle`](./content-title.tsx#L30)                 | Function  | Reusable title layout for cards and banners.                    |
| [`IZContentTitle`](./content-title.tsx#L17)                | Interface | Props for heading, subHeading, avatar, prefix, and suffix.      |
| [`ZContentTitleComponentModel`](./content-title.cm.mts#L7) | Class     | Locates the avatar, heading, and adornments in a content title. |

Heading and adornment props accept React nodes, allowing buttons or icons
alongside the title.

## Usage

```tsx
import { ZButton, ZContentTitle } from "@zthun/fashion-boutique";

export function PageTitle() {
  return (
    <ZContentTitle
      heading="Projects"
      subHeading="Manage your work"
      suffix={<ZButton label="New project" />}
    />
  );
}
```
