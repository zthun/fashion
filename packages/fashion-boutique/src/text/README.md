# Text

[Back to Fashion Boutique](../../README.md)

Edit text with themed single-line and multiline inputs.

## Exports

| Export                                     | Kind      | Description                                                                         |
| ------------------------------------------ | --------- | ----------------------------------------------------------------------------------- |
| [`useText`](./text.tsx#L61)                | Function  | Constructs a TextFieldProps object based on the props for an IZText component.      |
| [`withEnterCommit`](./text.tsx#L102)       | Function  | Constructs a keyboard handler that commits the value when the enter key is pressed. |
| [`ZTextArea`](./text-area.tsx#L42)         | Function  | Represents a text input that supports multiline.                                    |
| [`ZTextInput`](./text-input.tsx#L57)       | Function  | Represents a free form text component that just displays an html input.             |
| [`ZTextType`](./text-input.tsx#L16)        | Enum      | Represents the type of text.                                                        |
| [`IZText`](./text.tsx#L21)                 | Interface | Shared value, label, adornment, and control props.                                  |
| [`IZTextArea`](./text-area.tsx#L21)        | Interface | Props for a themed multiline text input.                                            |
| [`IZTextInput`](./text-input.tsx#L33)      | Interface | Represents props for the text input.                                                |
| [`ZTextComponentModel`](./text.cm.mts#L15) | Class     | Represents the component model for a ZText component.                               |

Text is edited locally and committed through `onValueChange` on blur.
`ZTextInput` also commits on Enter. Use `prefix` and `suffix` for adornments,
and `ZTextType.Password` for passwords.

## Usage

```tsx
import { ZTextArea, ZTextInput } from "@zthun/fashion-boutique";
import { useState } from "react";

export function ProfileFields() {
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  return (
    <>
      <ZTextInput
        label="Name"
        value={name}
        onValueChange={setName}
        placeholder="Your name"
      />
      <ZTextArea label="Notes" value={notes} onValueChange={setNotes} />
    </>
  );
}
```
