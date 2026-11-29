# Alert

[Back to Fashion Boutique](../../README.md)

Display a themed feedback message with an optional heading and avatar.

## Exports

| Export                                      | Kind      | Description                                               |
| ------------------------------------------- | --------- | --------------------------------------------------------- |
| [`ZAlert`](./alert.tsx#L36)                 | Function  | Renders a message with the alert role.                    |
| [`IZAlert`](./alert.tsx#L17)                | Interface | Props for the heading, message, avatar, and color scheme. |
| [`ZAlertComponentModel`](./alert.cm.mts#L8) | Class     | Represents the component model for the alert component.   |

The default color scheme is the theme's `error` fashion. Pass `fashion` to use
another severity.

## Usage

```tsx
import { ZAlert, useFashionTheme } from "@zthun/fashion-boutique";

export function SavedNotice() {
  const { success } = useFashionTheme();
  return (
    <ZAlert
      heading="Saved"
      message="Your changes were saved."
      fashion={success}
    />
  );
}
```
