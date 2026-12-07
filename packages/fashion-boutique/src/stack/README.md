# Stack

[Back to Fashion Boutique](../../README.md)

Arrange content using Flexbox with configurable direction, gaps, and alignment.

## Exports

| Export                       | Kind      | Description                                                                            |
| ---------------------------- | --------- | -------------------------------------------------------------------------------------- |
| [`ZFlex`](./flex.tsx#L31)    | Function  | Wraps content in a flex item with an adjustable basis, grow factor, and shrink factor. |
| [`ZStack`](./stack.tsx#L69)  | Function  | Arranges children in a row or column using Flexbox.                                    |
| [`IZFlex`](./flex.tsx#L10)   | Interface | Props for setting the flex behavior of a child.                                        |
| [`IZStack`](./stack.tsx#L26) | Interface | Props for arranging children using Flexbox.                                            |

A stack defaults to vertical orientation. Use `ZOrientation.Horizontal` for a
row and `ZFlex` to distribute available space.

`align.items`, `align.content`, `gap`, `justify.content`, and `wrap` each accept
a single value or a breakpoint object with an `xl` value and optional `lg`,
`md`, `sm`, and `xs` overrides. An omitted override uses the value from the next
larger breakpoint.

## Usage

```tsx
import { ZButton, ZFlex, ZStack } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZOrientation } from "@zthun/helpful-fn";

export function Toolbar() {
  return (
    <ZStack
      orientation={ZOrientation.Horizontal}
      gap={ZSizeFixed.Small}
      align={{ items: "center" }}
    >
      <ZFlex grow={1}>Document title</ZFlex>
      <ZButton label="Save" />
    </ZStack>
  );
}
```
