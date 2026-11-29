# Image

[Back to Fashion Boutique](../../README.md)

Display an image with size presets and a configurable object fit.

## Exports

| Export                                      | Kind      | Description                                         |
| ------------------------------------------- | --------- | --------------------------------------------------- |
| [`ZImage`](./image.tsx#L56)                 | Function  | Image with responsive dimensions.                   |
| [`IZImageSource`](./image.tsx#L25)          | Interface | Props for src, name, fit, width, and height.        |
| [`ZImageComponentModel`](./image.cm.mts#L6) | Class     | Represents the component model for an image source. |

`name` supplies the image's alternative text. The default `fit` is `fill`. Use
`contain` or `cover` to preserve the image’s aspect ratio, and set
`display="block"` when you want a block-level image.

## Usage

```tsx
import { ZImage } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

export function Logo() {
  return (
    <ZImage
      src="/images/logo.svg"
      name="Company logo"
      fit="contain"
      width={ZSizeFixed.Small}
      height={ZSizeFixed.Small}
    />
  );
}
```
