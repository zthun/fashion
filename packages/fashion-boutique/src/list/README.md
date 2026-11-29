# List

[Back to Fashion Boutique](../../README.md)

Display a themed list with optional interactive or highlighted items.

## Exports

| Export                                             | Kind      | Description                                                               |
| -------------------------------------------------- | --------- | ------------------------------------------------------------------------- |
| [`ZList`](./list.tsx#L33)                          | Function  | Represents a vertical list component.                                     |
| [`ZListItem`](./list-item.tsx#L43)                 | Function  | Renders one item in a themed list.                                        |
| [`IZList`](./list.tsx#L16)                         | Interface | Represents properties for the ZList component.                            |
| [`IZListItem`](./list-item.tsx#L16)                | Interface | Props for a list item with optional highlighting and interactive styling. |
| [`ZListComponentModel`](./list.cm.mts#L8)          | Class     | Represents a component model for a list.                                  |
| [`ZListItemComponentModel`](./list-item.cm.mts#L6) | Class     | Represents a component model for a single item underneath a ZList.        |

`ZList` provides the color scheme for its items. Use `compact` to reduce spacing
and `interactive` for interactive styling.

## Usage

```tsx
import { ZList, ZListItem } from "@zthun/fashion-boutique";
import { useState } from "react";

export function Menu() {
  const [selected, setSelected] = useState("Overview");
  return (
    <ZList>
      {["Overview", "Settings"].map((label) => (
        <ZListItem
          key={label}
          interactive
          highlight={selected === label}
          onClick={() => setSelected(label)}
        >
          {label}
        </ZListItem>
      ))}
    </ZList>
  );
}
```
