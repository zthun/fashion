import { cloneDeep, isUndefined, omitBy } from "lodash-es";

import type { IZIconFontAwesome } from "../icon/icon-font-awesome.js";

/**
 * Describes a Font Awesome icon to use as an avatar.
 */
export interface IZAvatarFontAwesome
  extends
    Required<Pick<IZIconFontAwesome, "name">>,
    Pick<IZIconFontAwesome, "animation" | "family" | "style"> {}

/**
 * Builds a Font Awesome avatar descriptor. The initial icon name is `user`.
 */
export class ZAvatarFontAwesomeBuilder {
  private _avatar: IZAvatarFontAwesome = { name: "user" };

  /**
   * Sets the icon name.
   *
   * @param name -
   *        The Font Awesome icon name.
   * @returns
   *        This builder.
   */
  public name(name: string): this {
    this._avatar.name = name;
    return this;
  }

  /**
   * Sets or clears the icon family.
   *
   * @param family -
   *        The Font Awesome family, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public family(family: IZAvatarFontAwesome["family"] | undefined): this {
    this._avatar.family = family;
    return this;
  }

  /**
   * Sets or clears the icon animation.
   *
   * @param animation -
   *        The animation class, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public animation(
    animation: IZAvatarFontAwesome["animation"] | undefined,
  ): this {
    this._avatar.animation = animation;
    return this;
  }

  /**
   * Sets or clears the descriptor's icon style.
   *
   * @param style -
   *        The Font Awesome style, or `undefined` to clear it.
   * @returns
   *        This builder.
   */
  public style(style: IZAvatarFontAwesome["style"] | undefined): this {
    this._avatar.style = style;
    return this;
  }

  /**
   * Copies the current icon descriptor.
   *
   * @returns
   *        The descriptor with undefined properties omitted.
   */
  public build(): IZAvatarFontAwesome {
    const avatar = cloneDeep(this._avatar);
    return omitBy(avatar, isUndefined) as IZAvatarFontAwesome;
  }
}

/**
 * Recognizes a Font Awesome avatar descriptor by its own `name` property.
 *
 * @param candidate -
 *        The value to inspect.
 * @returns
 *        Whether the value is a non-null object with its own `name` property.
 */
export function isAvatarFontAwesome(candidate: unknown) {
  return (
    candidate != null &&
    typeof candidate === "object" &&
    Object.hasOwn(candidate, "name")
  );
}
