# Not Found

[Back to Fashion Boutique](../../README.md)

Show a missing-page message and a button to return home.

## Exports

| Export                                             | Kind      | Description                                                 |
| -------------------------------------------------- | --------- | ----------------------------------------------------------- |
| [`ZNotFound`](./not-found.tsx#L33)                 | Function  | Renders a missing-page message and a button to return home. |
| [`ZSadFace`](./sad-face.tsx#L8)                    | Function  | Illustration used by the missing-page view.                 |
| [`IZNotFound`](./not-found.tsx#L20)                | Interface | Props for a missing-page view with a link home.             |
| [`ZNotFoundComponentModel`](./not-found.cm.mts#L8) | Class     | The component model for the ZNotFound component.            |

`ZNotFound` uses router navigation, so render it inside a router. Its `home`
route defaults to `/`.

## Usage

```tsx
import { ZNotFound, ZRoute, ZRouteMap, ZRouter } from "@zthun/fashion-boutique";

export function App() {
  return (
    <ZRouter>
      <ZRouteMap>
        <ZRoute path="/" element={<p>Home</p>} />
        <ZRoute path="*" element={<ZNotFound home="/" />} />
      </ZRouteMap>
    </ZRouter>
  );
}
```
