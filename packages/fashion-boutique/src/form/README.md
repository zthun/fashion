# Form

[Back to Fashion Boutique](../../README.md)

Edit an object through metadata-driven fields and commit or reset its draft.

## Exports

| Export                                                           | Kind      | Description                                                                                |
| ---------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------ |
| [`ZForm`](./form.tsx#L21)                                        | Function  | Renders a form that commits the draft on submit and restores the committed value on reset. |
| [`ZFormButton`](./form-button.tsx#L28)                           | Function  | Submit or reset button enabled when the draft differs from the original.                   |
| [`ZFormField`](./form-field.tsx#L26)                             | Function  | Selects a control for the field metadata and binds it to the form draft.                   |
| [`ZFormFieldRenderBoolean`](./form-field-render-boolean.tsx#L13) | Class     | Renders a checkbox for boolean field metadata.                                             |
| [`ZFormFieldRenderNothing`](./form-field-render-nothing.tsx#L8)  | Class     | Returns empty content for metadata without a supported control.                            |
| [`ZFormFieldRenderText`](./form-field-render-text.tsx#L13)       | Class     | Renders a text input for text and file field metadata.                                     |
| [`ZFormStateContext`](./form-state.mts#L39)                      | Constant  | Provides the form state to descendant fields and controls.                                 |
| [`useFormState`](./form-state.mts#L43)                           | Function  | Reads the committed value and draft from the nearest form provider.                        |
| [`IZForm`](./form.tsx#L12)                                       | Interface | Props for a form with a committed object value and editable child fields.                  |
| [`IZFormButtonSubmit`](./form-button.tsx#L11)                    | Interface | Props for a button that controls a Fashion form.                                           |
| [`IZFormField`](./form-field.tsx#L13)                            | Interface | Props for a metadata-driven form field.                                                    |
| [`IZFormFieldRender`](./form-field-render.mts#L9)                | Interface | Renders a form control for field metadata and the current draft.                           |
| [`IZFormState`](./form-state.mts#L7)                             | Interface | The committed form value, editable draft, and state update callbacks.                      |
| [`ZFormComponentModel`](./form.cm.mts#L9)                        | Class     | Locates fields and buttons in a Fashion form.                                              |
| [`ZFormButtonComponentModel`](./form-button.cm.mts#L8)           | Class     | Locates the underlying button for a form action in component tests.                        |
| [`ZFormFieldComponentModel`](./form-field.cm.mts#L9)             | Class     | Locates the editor rendered for a form field in component tests.                           |

Submitting calls `onValueChange` with the draft. A native form reset restores
the original object. Text and file metadata render text controls; boolean
metadata renders a checkbox; unsupported types render nothing. The context's
`reset()` method is currently a no-op.

## Usage

```tsx
import { ZForm, ZFormButton, ZFormField } from "@zthun/fashion-boutique";
import type { IZMetadata } from "@zthun/helpful-query";
import { useState } from "react";

export function Editor({ fields }: { fields: IZMetadata[] }) {
  const [record, setRecord] = useState<object>({});
  return (
    <ZForm value={record} onValueChange={setRecord}>
      {fields.map((metadata) => (
        <ZFormField key={metadata.id} metadata={metadata} />
      ))}
      <ZFormButton type="reset" />
      <ZFormButton type="submit" ButtonProps={{ label: "Save" }} />
    </ZForm>
  );
}
```
