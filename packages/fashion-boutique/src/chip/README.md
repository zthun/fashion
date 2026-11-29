# Chip

[Back to Fashion Boutique](../../README.md)

Display a compact themed label with optional prefix and suffix content.

The chip is used from its source directory. The example uses a relative import
to illustrate this usage.

## Usage

```tsx
import { ZChip } from "./chip.js";

export function Status() {
  return <ZChip prefix={<span aria-hidden="true">✓</span>}>Active</ZChip>;
}
```
