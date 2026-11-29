# Avatar

[Back to Fashion Boutique](../../README.md)

Render an image or a Font Awesome icon from a descriptor. Use descriptors to
store an avatar alongside data such as a navigation route.

## Exports

| Export                                                       | Kind       | Description                                                                                  |
| ------------------------------------------------------------ | ---------- | -------------------------------------------------------------------------------------------- |
| [`ZAvatar`](./avatar.tsx#L34)                                | Function   | Renders an avatar from a descriptor, or an empty container when no descriptor is recognized. |
| [`isAvatarFontAwesome`](./avatar-font-awesome.mts#L93)       | Function   | Recognizes a Font Awesome avatar descriptor by its own `name` property.                      |
| [`ZAvatarFontAwesomeBuilder`](./avatar-font-awesome.mts#L16) | Class      | Builds a Font Awesome avatar descriptor. The initial icon name is `user`.                    |
| [`isAvatarImage`](./avatar-image.mts#L49)                    | Function   | Recognizes an image avatar descriptor by its own `src` property.                             |
| [`ZAvatarImageBuilder`](./avatar-image.mts#L14)              | Class      | Builds an image avatar descriptor. The initial source is a Gravatar URL.                     |
| [`IZAvatar`](./avatar.tsx#L19)                               | Interface  | Props for displaying an image or Font Awesome avatar.                                        |
| [`IZAvatarDescriptor`](./avatar-descriptor.mts#L7)           | Type alias | Describes an avatar as an image source or a Font Awesome icon.                               |
| [`IZAvatarFontAwesome`](./avatar-font-awesome.mts#L8)        | Interface  | Describes a Font Awesome icon to use as an avatar.                                           |
| [`IZAvatarImage`](./avatar-image.mts#L9)                     | Interface  | Describes an image avatar by its source URL.                                                 |

Use `width` to size either avatar type and `height` to size image avatars. The
`display` prop sets the CSS display mode. Images are rendered with
`object-fit: scale-down`.

## Usage

```tsx
import { ZAvatar, ZAvatarFontAwesomeBuilder } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

const avatar = new ZAvatarFontAwesomeBuilder().name("user").build();

export function ProfileAvatar() {
  return <ZAvatar value={avatar} width={ZSizeFixed.Small} display="block" />;
}
```
