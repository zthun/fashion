# Theme

[Back to Fashion Theme](../../README.md)

Group component color schemes into a named application theme.

## Exports

| Export                                             | Kind       | Description                                                |
| -------------------------------------------------- | ---------- | ---------------------------------------------------------- |
| [`ZFashionPriority`](./fashion-theme.mts#L9)       | Enum       | Names for primary, secondary, and tertiary schemes.        |
| [`ZFashionSeverity`](./fashion-theme.mts#L31)      | Enum       | Names for success, warning, error, and info schemes.       |
| [`ZFashionArea`](./fashion-theme.mts#L53)          | Enum       | Names for body, surface, and component schemes.            |
| [`ZFashionContrast`](./fashion-theme.mts#L71)      | Enum       | Names for dark, light, and opposite schemes.               |
| [`ZFashionIntrinsic`](./fashion-theme.mts#L96)     | Enum       | Names for inherit and transparent schemes.                 |
| [`ZFashionThemeBuilder`](./fashion-theme.mts#L150) | Class      | Builder with setters for named theme color schemes.        |
| [`ZFashionName`](./fashion-theme.mts#L110)         | Type alias | The name of a color scheme in a Fashion theme.             |
| [`ZFashionRecord`](./fashion-theme.mts#L119)       | Type alias | The color schemes keyed by their names in a Fashion theme. |
| [`IZFashionTheme`](./fashion-theme.mts#L124)       | Interface  | Named theme containing every standard fashion.             |

The builder starts with a theme named `Default`. Its priority, severity, area,
and contrast entries all use the baseline white-and-black fashion; the enum
names do not assign distinct colors. Inherit and transparent entries use their
special schemes.

Customize an entry with its matching builder method, such as `primary`,
`success`, or `body`. `copy(theme)` deep-copies an existing theme into the
builder. `build()` returns a deep copy with the top-level object frozen; nested
fashion objects are not frozen.

## Usage

```ts
import {
  black,
  hex,
  white,
  ZFashionBuilder,
  ZFashionPriority,
  ZFashionThemeBuilder,
} from "@zthun/fashion-theme";

const primary = new ZFashionBuilder()
  .name("Ocean")
  .idle({ foreground: hex(0x0066cc), contrast: white() })
  .build();

const body = new ZFashionBuilder()
  .name("Page")
  .idle({ foreground: white(), background: white(), contrast: black() })
  .build();

const theme = new ZFashionThemeBuilder()
  .name("Ocean theme")
  .primary(primary)
  .body(body)
  .build();

console.log(theme.name); // "Ocean theme"
console.log(theme[ZFashionPriority.Primary].name); // "Ocean"

const variant = new ZFashionThemeBuilder()
  .copy(theme)
  .name("Ocean variant")
  .build();
```
