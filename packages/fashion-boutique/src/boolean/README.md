# Boolean

[Back to Fashion Boutique](../../README.md)

Edit boolean values with a checkbox or switch.

## Exports

| Export                                           | Kind      | Description                                                    |
| ------------------------------------------------ | --------- | -------------------------------------------------------------- |
| [`ZBooleanCheckbox`](./boolean-checkbox.tsx#L28) | Function  | Renders a checkbox that supports an indeterminate state.       |
| [`ZBooleanSwitch`](./boolean-switch.tsx#L22)     | Function  | Renders a switch that supports an indeterminate state.         |
| [`IZBoolean`](./boolean.mts#L12)                 | Interface | Shared value, label, disabled, required, and fashion props.    |
| [`ZBooleanComponentModel`](./boolean.cm.mts#L13) | Class     | Represents a react component model for the ZBoolean component. |

Use `value` and `onValueChange` to control the value. An indeterminate checkbox
becomes checked when activated.

## Usage

```tsx
import { ZBooleanCheckbox, ZBooleanSwitch } from "@zthun/fashion-boutique";
import { useState } from "react";

export function Preferences() {
  const [accepted, setAccepted] = useState<boolean | null>(null);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <ZBooleanCheckbox
        label="Accept terms"
        value={accepted}
        onValueChange={setAccepted}
      />
      <ZBooleanSwitch
        label="Notifications"
        value={enabled}
        onValueChange={setEnabled}
      />
    </>
  );
}
```
