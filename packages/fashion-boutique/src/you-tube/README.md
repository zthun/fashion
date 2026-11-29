# YouTube

[Back to Fashion Boutique](../../README.md)

Embed a YouTube video in a responsive container with a 16:9 aspect ratio.

## Exports

| Export                                                      | Kind      | Description                                            |
| ----------------------------------------------------------- | --------- | ------------------------------------------------------ |
| [`ZYouTubeVideo`](./you-tube-video.tsx#L24)                 | Function  | Embeds a YouTube video in a responsive 16:9 container. |
| [`IZYouTubeVideo`](./you-tube-video.tsx#L11)                | Interface | Props for a responsive YouTube embed.                  |
| [`ZYouTubeVideoComponentModel`](./you-tube-video.cm.mts#L6) | Class     | The component model for an embedded YouTube video.     |

`identity` is the video ID, not a full URL. `name` supplies the iframe title.

## Usage

```tsx
import { ZYouTubeVideo } from "@zthun/fashion-boutique";

export function Video() {
  return <ZYouTubeVideo identity="jNQXAC9IVRw" name="Me at the zoo" />;
}
```
