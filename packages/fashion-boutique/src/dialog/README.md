# Dialog

[Back to Fashion Boutique](../../README.md)

Display content in a modal, drawer, or popup backed by the native dialog
element.

## Exports

| Export                                         | Kind      | Description                                                     |
| ---------------------------------------------- | --------- | --------------------------------------------------------------- |
| [`ZDrawer`](./drawer.tsx#L34)                  | Function  | Renders a dialog as an edge-aligned drawer.                     |
| [`ZModal`](./modal.tsx#L49)                    | Function  | Renders a modal dialog with optional header and footer content. |
| [`ZPopup`](./popup.tsx#L66)                    | Function  | Renders a dialog positioned relative to an anchor element.      |
| [`IZDrawer`](./drawer.tsx#L21)                 | Interface | Props for a dialog aligned to an edge of the viewport.          |
| [`IZModal`](./modal.tsx#L27)                   | Interface | Props for a modal dialog and its dimensions.                    |
| [`IZPopup`](./popup.tsx#L35)                   | Interface | Props for positioning a popup relative to an anchor.            |
| [`ZDialogComponentModel`](./dialog.cm.mts#L13) | Class     | Inspects the parts and native open state of a dialog.           |

Control visibility with `open` and update it in `onClose`. `persistent` prevents
backdrop and Escape dismissal. Header and footer callbacks render additional
regions. The shared `useDialog` hook and `IZDialog` interface are source-only
exports.

## Usage

```tsx
import { ZButton, ZModal } from "@zthun/fashion-boutique";
import { useState } from "react";

export function Details() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ZButton label="Show details" onClick={() => setOpen(true)} />
      <ZModal
        open={open}
        onClose={() => setOpen(false)}
        renderHeader={() => <h2>Details</h2>}
        renderFooter={() => (
          <ZButton label="Close" onClick={() => setOpen(false)} />
        )}
      >
        <p>Additional information.</p>
      </ZModal>
    </>
  );
}
```
