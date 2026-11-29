# Route

[Back to Fashion Boutique](../../README.md)

Describe a destination with a path and optional display name, description, and
avatar. Pass a descriptor to an
[Explorer route node](../explorer-tree/README.md) to turn it into sidebar
navigation.

## Exports

| Export                             | Kind      | Description                                                          |
| ---------------------------------- | --------- | -------------------------------------------------------------------- |
| [`ZRouteBuilder`](./route.mts#L40) | Class     | Builds a route descriptor with a path and optional display metadata. |
| [`IZRoute`](./route.mts#L10)       | Interface | Describes a destination and its optional display metadata.           |

Use `ZRouteBuilder.github()` for GitHub's home page, a user or organization
page, or a repository URL. Use [Router](../router/README.md) to register routes
with React Router.

## Usage

```ts
import {
  ZAvatarFontAwesomeBuilder,
  ZRouteBuilder,
} from "@zthun/fashion-boutique";

const helpRoute = new ZRouteBuilder()
  .path("/help")
  .name("Help")
  .description("Find help using the application.")
  .avatar(new ZAvatarFontAwesomeBuilder().name("circle-question").build())
  .build();
```
