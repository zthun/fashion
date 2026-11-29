# Theme

[Back to Fashion Boutique](../../README.md)

Provide colors, spacing, and device breakpoints to Fashion components.

## Exports

| Export                                       | Kind      | Description                                                                       |
| -------------------------------------------- | --------- | --------------------------------------------------------------------------------- |
| [`useFashionTheme`](./fashion.mts#L20)       | Function  | Reads the active Fashion theme.                                                   |
| [`useFashion`](./fashion.mts#L32)            | Function  | Looks up a color scheme in the active theme.                                      |
| [`useFashionTailor`](./fashion.mts#L50)      | Function  | Reads the active spacing and border size conversions.                             |
| [`useFashionDevice`](./fashion.mts#L67)      | Function  | Reads the active device breakpoints.                                              |
| [`ZFashionThemeContext`](./fashion.mts#L10)  | Constant  | Provides the active palette and defaults to the theme builder's standard palette. |
| [`ZFashionTailorContext`](./fashion.mts#L40) | Constant  | Provides the size conversions used by Fashion components.                         |
| [`ZFashionDeviceContext`](./fashion.mts#L57) | Constant  | Provides the device breakpoints used by Fashion components.                       |
| [`useKeyframes`](./styled.tsx#L23)           | Function  | Injects css into the head tag for animations into the document.                   |
| [`useCss`](./styled.tsx#L36)                 | Function  | Injects css into the head tag on the document.                                    |
| [`useGlobalCss`](./styled.tsx#L46)           | Function  | Adds global css to the head tag on the document.                                  |
| [`ZStyled`](./styled.tsx#L93)                | Function  | Applies the theme’s body background and text colors.                              |
| [`IZStyled`](./styled.tsx#L86)               | Interface | Properties for the styled application.                                            |

The default theme comes from `ZFashionThemeBuilder`. Override it with a context
provider; the example uses the separately installed `@zthun/fashion-theme-dark`
package.

## Usage

```tsx
import {
  ZButton,
  ZFashionThemeContext,
  ZStyled,
} from "@zthun/fashion-boutique";
import themeDark from "@zthun/fashion-theme-dark";

export function App() {
  return (
    <ZFashionThemeContext value={themeDark}>
      <ZStyled>
        <ZButton label="Get started" />
      </ZStyled>
    </ZFashionThemeContext>
  );
}
```
