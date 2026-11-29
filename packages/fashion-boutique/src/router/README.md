# Router

[Back to Fashion Boutique](../../README.md)

Configure hash-based navigation and nested routes.

## Exports

| Export                                               | Kind      | Description                                                                    |
| ---------------------------------------------------- | --------- | ------------------------------------------------------------------------------ |
| [`ZRouter`](./router-dom.mts#L15)                    | Constant  | Alias for HashRouter.                                                          |
| [`ZRoute`](./router-dom.mts#L19)                     | Constant  | Declares a route within a route map.                                           |
| [`ZRouteMap`](./router-dom.mts#L23)                  | Constant  | Selects the route that matches the current location.                           |
| [`ZNavigate`](./router-dom.mts#L27)                  | Constant  | Navigates to a new location when rendered.                                     |
| [`ZOutlet`](./router-dom.mts#L31)                    | Constant  | Renders the currently matched child route.                                     |
| [`useNavigate`](./router-dom.mts#L36)                | Constant  | Returns a function for navigating from the active router.                      |
| [`useLocation`](./router-dom.mts#L40)                | Constant  | Returns the active router location.                                            |
| [`useParams`](./router-dom.mts#L44)                  | Constant  | Returns parameters captured by the current route pattern.                      |
| [`ZTestRouter`](./test-router.tsx#L14)               | Function  | Creates a router with the supplied location and navigator for component tests. |
| [`useRouteMatcher`](./use-route-matcher.mts#L40)     | Function  | Matches the router pathname against a list of paths.                           |
| [`ZRouteMatchStrategy`](./use-route-matcher.mts#L8)  | Enum      | How the match comparison should work.                                          |
| [`IZRouterProps`](./test-router.tsx#L6)              | Interface | Props for supplying a location and navigator directly to a test router.        |
| [`IZRouteMatchOptions`](./use-route-matcher.mts#L22) | Interface | Options for route matching.                                                    |

Render routing hooks and route maps inside a router. `ZRouter` stores paths in
the URL hash, such as `#/settings`.

Call `useRouteMatcher()` inside a router, then pass the returned function a list
of pathnames to check. Matching ignores case and empty slash-separated segments.
The default strategy compares string prefixes, so `/settings` matches both
`/settings/profile` and `/settings-old`. Pass
`{ strategy: ZRouteMatchStrategy.Exact }` to match the whole normalized path.

## Usage

```tsx
import { ZLink, ZRoute, ZRouteMap, ZRouter } from "@zthun/fashion-boutique";

export function App() {
  return (
    <ZRouter>
      <ZLink href="#/settings" label="Settings" />
      <ZRouteMap>
        <ZRoute path="/" element={<p>Home</p>} />
        <ZRoute path="/settings" element={<p>Settings</p>} />
      </ZRouteMap>
    </ZRouter>
  );
}
```
