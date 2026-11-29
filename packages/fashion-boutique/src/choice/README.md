# Choice

[Back to Fashion Boutique](../../README.md)

Choose one or more values from a list of options.

## Exports

| Export                                                     | Kind      | Description                                                                  |
| ---------------------------------------------------------- | --------- | ---------------------------------------------------------------------------- |
| [`useChoice`](./choice.tsx#L141)                           | Function  | Shared selection, lookup, and rendering logic.                               |
| [`ZChoiceSelect`](./choice-select.tsx#L29)                 | Function  | Select control for choosing options.                                         |
| [`ZChoiceToggle`](./choice-toggle.tsx#L17)                 | Function  | Group of toggle controls for choosing options.                               |
| [`IZChoiceOption`](./choice.tsx#L18)                       | Interface | A selectable option paired with a render key and a selection value.          |
| [`IZChoice`](./choice.tsx#L36)                             | Interface | Shared props for selecting one or more options.                              |
| [`IZChoiceApi`](./choice.tsx#L75)                          | Interface | The normalized options and selection operations returned by the choice hook. |
| [`ZChoiceComponentModel`](./choice.cm.mts#L16)             | Class     | Represents a generic common implementation of a ZChoiceComponent model.      |
| [`ZChoiceOptionComponentModel`](./choice-option.cm.mts#L6) | Class     | Represents a choice option or value in the Choice component model.           |

`identifier` maps an option to its value and `display` supplies its text. Single
selection emits a value or `null`; multiple selection emits an array or `null`
when cleared.

## Usage

```tsx
import { ZChoiceSelect, ZChoiceToggle } from "@zthun/fashion-boutique";

const sizes = ["Small", "Medium", "Large"];
export function SizeChoices() {
  return (
    <>
      <ZChoiceSelect label="Size" options={sizes} />
      <ZChoiceToggle label="Available sizes" options={sizes} multiple />
    </>
  );
}
```
