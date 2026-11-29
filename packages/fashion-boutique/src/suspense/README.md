# Suspense

[Back to Fashion Boutique](../../README.md)

Show an animated indicator while work is in progress.

## Exports

| Export                                              | Kind      | Description                                             |
| --------------------------------------------------- | --------- | ------------------------------------------------------- |
| [`ZSuspenseProgress`](./suspense-progress.tsx#L39)  | Function  | Renders a line bar suspense.                            |
| [`ZSuspenseRotate`](./suspense-rotate.tsx#L29)      | Function  | Renders a rotating circle suspense.                     |
| [`IZSuspense`](./suspense.mts#L9)                   | Interface | Shared indicator props.                                 |
| [`IZSuspenseProgress`](./suspense-progress.tsx#L18) | Interface | Props for a progress bar that indicates ongoing work.   |
| [`IZSuspenseRotate`](./suspense-rotate.tsx#L13)     | Interface | Props for a rotating indicator that shows ongoing work. |
| [`ZSuspenseComponentModel`](./suspense.cm.mts#L6)   | Class     | Represents a component model for suspense.              |

`disabled` hides the indicator. These components display loading state; they do
not suspend rendering like React's Suspense component.

## Usage

```tsx
import { ZSuspenseProgress, ZSuspenseRotate } from "@zthun/fashion-boutique";

export function Loading({ loading }: { loading: boolean }) {
  return (
    <>
      <ZSuspenseProgress disabled={!loading} />
      <ZSuspenseRotate disabled={!loading} />
    </>
  );
}
```
