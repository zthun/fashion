import { ZUrlBuilder } from "@zthun/webigail-url";
import { cloneDeep } from "lodash-es";

import type { IZImageSource } from "../image/image.js";

/**
 * Describes an image avatar by its source URL.
 */
export interface IZAvatarImage extends Required<Pick<IZImageSource, "src">> {}

/**
 * Builds an image avatar descriptor. The initial source is a Gravatar URL.
 */
export class ZAvatarImageBuilder {
  private _image: IZAvatarImage = { src: new ZUrlBuilder().gravatar().build() };

  /**
   * Sets the image source.
   *
   * @param src -
   *        The URL or path to the image.
   * @returns
   *        This builder.
   */
  public src(src: string) {
    this._image.src = src;
    return this;
  }

  /**
   * Copies the current image descriptor.
   *
   * @returns
   *        The descriptor containing the image source.
   */
  public build() {
    return cloneDeep(this._image);
  }
}

/**
 * Recognizes an image avatar descriptor by its own `src` property.
 *
 * @param candidate -
 *        The value to inspect.
 * @returns
 *        Whether the value is a non-null object with its own `src` property.
 */
export function isAvatarImage(candidate: unknown): candidate is IZAvatarImage {
  return (
    candidate != null &&
    typeof candidate === "object" &&
    Object.hasOwn(candidate, "src")
  );
}
