# Bubble

[Back to Fashion Boutique](../../README.md)

Place content inside a circular themed container.

## Exports

| Export                                        | Kind      | Description                                                          |
| --------------------------------------------- | --------- | -------------------------------------------------------------------- |
| [`ZBubble`](./bubble.tsx#L60)                 | Function  | Circular container with responsive size and optional click handling. |
| [`IZBubble`](./bubble.tsx#L28)                | Interface | Props for width, padding, border, fashion, and children.             |
| [`ZBubbleComponentModel`](./bubble.cm.mts#L8) | Class     | Interacts with a bubble and reads its rendered style metadata.       |

`width` uses fixed size values and can vary by device. Supply `onClick` to
enable interaction.

## Usage

```tsx
import { ZBubble } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

export function Avatar() {
  return <ZBubble width={ZSizeFixed.Medium}>AB</ZBubble>;
}
```
