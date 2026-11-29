# Icon

[Back to Fashion Boutique](../../README.md)

Render Font Awesome or Material icons with themed colors and responsive sizing.

## Exports

| Export                                                    | Kind      | Description                                                                                 |
| --------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------- |
| [`useIconStyles`](./icon.mts#L53)                         | Function  | Builds the shared responsive styles for an icon.                                            |
| [`useIconProvider`](./icon.mts#L113)                      | Function  | Loads an icon provider stylesheet into the document if a link to it does not already exist. |
| [`ZIconFontAwesome`](./icon-font-awesome.tsx#L42)         | Function  | Renders an icon from the Font Awesome stylesheet.                                           |
| [`ZIconFontAwesomeProvider`](./icon-font-awesome.tsx#L10) | Constant  | The stylesheet URL for the Font Awesome provider.                                           |
| [`ZIconFontAwesomeVendor`](./icon-font-awesome.tsx#L15)   | Constant  | The vendor identifier for Font Awesome icons.                                               |
| [`ZIconMaterial`](./icon-material.tsx#L23)                | Function  | Material icon rendered by name.                                                             |
| [`ZIconMaterialProvider`](./icon-material.tsx#L10)        | Constant  | The stylesheet URL for the Material Icons provider.                                         |
| [`ZIconMaterialVendor`](./icon-material.tsx#L15)          | Constant  | The vendor identifier for Material Icons.                                                   |
| [`IZIcon`](./icon.mts#L23)                                | Interface | Common icon props.                                                                          |
| [`IZIconFontAwesome`](./icon-font-awesome.tsx#L20)        | Interface | Props for selecting and styling a Font Awesome icon.                                        |
| [`ZIconComponentModel`](./icon.cm.mts#L6)                 | Class     | The component model for font based icons.                                                   |

The components load their provider stylesheet into the document. Names must
match the selected icon provider. `width` controls icon size, and `display` sets
the CSS display mode. Icons default to `inline-block`.

## Usage

```tsx
import { ZIconFontAwesome, ZIconMaterial } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

export function Icons() {
  return (
    <>
      <ZIconFontAwesome name="check" width={ZSizeFixed.Small} />
      <ZIconMaterial name="home" width={ZSizeFixed.Medium} />
    </>
  );
}
```
