# Label

[Back to Fashion Boutique](../../README.md)

Label a control or arrange a label alongside its content.

## Exports

| Export                           | Kind      | Description                                                                |
| -------------------------------- | --------- | -------------------------------------------------------------------------- |
| [`ZLabel`](./label.tsx#L33)      | Function  | Renders a themed HTML label.                                               |
| [`ZLabeled`](./labeled.tsx#L46)  | Function  | Places a label before or after content in a horizontal or vertical layout. |
| [`IZLabel`](./label.tsx#L15)     | Interface | Props for a label associated with a form control.                          |
| [`IZLabeled`](./labeled.tsx#L18) | Interface | Props for placing a label around content.                                  |

Connect a native label to a control using `htmlFor`. `ZLabeled` supports
horizontal or vertical orientation and prefix or suffix label placement.

## Usage

```tsx
import { ZLabel, ZLabeled } from "@zthun/fashion-boutique";

export function Fields() {
  return (
    <>
      <ZLabel htmlFor="email" required>
        Email
      </ZLabel>
      <input id="email" type="email" />
      <ZLabeled label="Notes" LabelProps={{ htmlFor: "notes" }}>
        <textarea id="notes" />
      </ZLabeled>
    </>
  );
}
```
