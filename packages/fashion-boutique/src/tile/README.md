# Tile

[Back to Fashion Boutique](../../README.md)

Display an interactive themed box for a selectable action or item.

## Exports

| Export                                     | Kind      | Description                                                        |
| ------------------------------------------ | --------- | ------------------------------------------------------------------ |
| [`ZTile`](./tile.tsx#L39)                  | Function  | Renders an interactive themed box for a selectable action or item. |
| [`IZTile`](./tile.tsx#L19)                 | Interface | Properties for the tile component.                                 |
| [`ZTileComponentModel`](./tile.cm.mts#L10) | Class     | Exercises pointer and keyboard activation on a tile.               |

`onActivate` runs on click or keyboard activation with Enter or Space.

## Usage

```tsx
import { ZTile } from "@zthun/fashion-boutique";
import { useState } from "react";

export function ProjectTile() {
  const [opened, setOpened] = useState(false);
  return (
    <ZTile onActivate={() => setOpened(true)}>
      {opened ? "Project opened" : "Open project"}
    </ZTile>
  );
}
```
