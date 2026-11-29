# Card

[Back to Fashion Boutique](../../README.md)

Display content in a themed surface with an optional title and footer.

## Exports

| Export                                    | Kind      | Description                                              |
| ----------------------------------------- | --------- | -------------------------------------------------------- |
| [`ZCard`](./card.tsx#L65)                 | Function  | Surface container with header, body, and footer regions. |
| [`IZCard`](./card.tsx#L33)                | Interface | Props for TitleProps, footer, dimensions, and children.  |
| [`ZCardComponentModel`](./card.cm.mts#L9) | Class     | Represents a component model for a ZCard component.      |

`TitleProps` configures `ZContentTitle`. Width and height can be responsive size
values.

## Usage

```tsx
import { ZButton, ZCard } from "@zthun/fashion-boutique";

export function ProfileCard() {
  return (
    <ZCard
      TitleProps={{ heading: "Profile", subHeading: "Account details" }}
      footer={<ZButton label="Edit profile" />}
    >
      <p>Alex Morgan</p>
    </ZCard>
  );
}
```
