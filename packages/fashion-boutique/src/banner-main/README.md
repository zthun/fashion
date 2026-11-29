# Banner Main

[Back to Fashion Boutique](../../README.md)

Compose a themed application shell with a title banner and padded main content.

## Exports

| Export                                                 | Kind      | Description                                                  |
| ------------------------------------------------------ | --------- | ------------------------------------------------------------ |
| [`ZBannerMain`](./banner-main.tsx#L24)                 | Function  | Combines ZStyled, ZBanner, ZContentTitle, and a main region. |
| [`IZBannerMain`](./banner-main.tsx#L14)                | Interface | Children and TitleProps for the page header.                 |
| [`ZBannerMainComponentModel`](./banner-main.cm.mts#L9) | Class     | The component model for the banner main component.           |

`TitleProps` accepts headings, an avatar, and prefix or suffix content. The
shell applies global body styling through `ZStyled`.

## Usage

```tsx
import { ZBannerMain, ZParagraph } from "@zthun/fashion-boutique";

export function App() {
  return (
    <ZBannerMain
      TitleProps={{ heading: "Dashboard", subHeading: "Your daily overview" }}
    >
      <ZParagraph>Welcome back.</ZParagraph>
    </ZBannerMain>
  );
}
```
