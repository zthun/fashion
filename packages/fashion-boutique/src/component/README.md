# Component Contracts

[Back to Fashion Boutique](../../README.md)

Compose shared TypeScript prop interfaces for custom components.

## Exports

| Export                                                    | Kind      | Description                                                                    |
| --------------------------------------------------------- | --------- | ------------------------------------------------------------------------------ |
| [`IZComponentAdornment`](./component-adornment.mts#L6)    | Interface | A component that contains optional adornments in addition to the main content. |
| [`IZComponentAvatar`](./component-avatar.mts#L6)          | Interface | A component that contains support for an avatar.                               |
| [`IZComponentCompact`](./component-compact.mts#L4)        | Interface | Props for selecting a compact presentation.                                    |
| [`IZComponentDataSource`](./component-data-source.mts#L6) | Interface | Props for a component that queries a data source.                              |
| [`IZComponentDisabled`](./component-disabled.mts#L4)      | Interface | Represents a component that can be disabled.                                   |
| [`IZComponentDisplay`](./component-display.mts#L6)        | Interface | Adds support to set the display for a component.                               |
| [`IZComponentDomEvents`](./component-dom-events.mts#L6)   | Interface | Props for forwarding DOM attributes and event handlers to a component element. |
| [`IZComponentFashion`](./component-fashion.mts#L6)        | Interface | Represents a component that contains color.                                    |
| [`IZComponentFooter`](./component-footer.mts#L6)          | Interface | Props for a component with a footer.                                           |
| [`IZComponentHeading`](./component-heading.mts#L6)        | Interface | A component that contains a heading.                                           |
| [`IZComponentHeight`](./component-height.mts#L6)          | Interface | Represents a component that contains a height.                                 |
| [`IZComponentHierarchy`](./component-hierarchy.mts#L4)    | Interface | Represents a component that can have children.                                 |
| [`IZComponentLabel`](./component-label.mts#L6)            | Interface | Represents a component that has a built in label.                              |
| [`IZComponentLoading`](./component-loading.mts#L4)        | Interface | Represents a component that can have a loading flag.                           |
| [`IZComponentName`](./component-name.mts#L4)              | Interface | Represents a component that can have a name.                                   |
| [`IZComponentRange`](./component-range.mts#L4)            | Interface | Represents a component that can have a range value.                            |
| [`IZComponentRef`](./component-ref.mts#L6)                | Interface | A component that has a ref.                                                    |
| [`IZComponentRequired`](./component-required.mts#L4)      | Interface | Represents a component that has a required property.                           |
| [`IZComponentSource`](./component-source.mts#L4)          | Interface | Represents a component that loads an external source.                          |
| [`IZComponentStyle`](./component-style.mts#L4)            | Interface | Represents a component that can have attached classes.                         |
| [`IZComponentTabIndex`](./component-tab-index.mts#L4)     | Interface | Represents a component that can acquire focus.                                 |
| [`IZComponentValue`](./component-value.mts#L4)            | Interface | Represents a component that takes and modifies a value.                        |
| [`IZComponentValueReadonly`](./component-value.mts#L18)   | Interface | The readonly variant for component value.                                      |
| [`IZComponentWidth`](./component-width.mts#L6)            | Interface | Represents a component that contains an optional width.                        |

These interfaces describe props and have no runtime behavior.
`IZComponentOrientation` is defined in this directory but is not exported from
the package root.

## Usage

```tsx
import type {
  IZComponentHierarchy,
  IZComponentStyle,
  IZComponentValue,
} from "@zthun/fashion-boutique";

interface RatingProps
  extends IZComponentHierarchy, IZComponentStyle, IZComponentValue<number> {}

export function Rating({
  value = 0,
  onValueChange,
  className,
  children,
}: RatingProps) {
  return (
    <button className={className} onClick={() => onValueChange?.(value + 1)}>
      {children}: {value}
    </button>
  );
}
```
