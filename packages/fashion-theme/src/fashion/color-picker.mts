import type { ZRequiredDeep } from "@zthun/helpful-fn";
import { firstDefined } from "@zthun/helpful-fn";

import type { IZFashion } from "./fashion.mjs";
import type { IZFashionState } from "./fashion-state.mjs";

/**
 * Represents a helper fashion that retrieves rules based on a set of requirements.
 *
 * A color picker will return a color for every state and part, with idle
 * being the fallback for everything.
 */
export class ZColorPicker implements ZRequiredDeep<Omit<IZFashion, "name">> {
  /**
   * Initializes a new instance of this object.
   *
   * @param fashion -
   *        The color scheme to resolve.
   */
  public constructor(public fashion: IZFashion) {}

  /**
   * Resolves the idle colors, using the idle foreground for missing backgrounds and borders.
   */
  public get idle() {
    const { fashion } = this;
    return {
      get foreground() {
        return fashion.idle.foreground;
      },
      get contrast() {
        return fashion.idle.contrast;
      },
      get background() {
        return firstDefined(this.foreground, fashion.idle.background);
      },
      get border() {
        return firstDefined(this.foreground, fashion.idle.border);
      },
    };
  }

  /**
   * Resolves hover colors with idle fallbacks.
   */
  public get hover() {
    return this._getStateWithFallbackToIdle(this.fashion.hover);
  }

  /**
   * Resolves focus colors with idle fallbacks.
   */
  public get focus() {
    return this._getStateWithFallbackToIdle(this.fashion.focus);
  }

  /**
   * Resolves active colors with idle fallbacks.
   */
  public get active() {
    return this._getStateWithFallbackToIdle(this.fashion.active);
  }

  private _getStateWithFallbackToIdle(state?: IZFashionState) {
    const { idle } = this;

    return {
      get foreground() {
        return firstDefined(idle.foreground, state?.foreground);
      },
      get background() {
        return firstDefined(
          idle.background,
          state?.background,
          state?.foreground,
        );
      },
      get contrast() {
        return firstDefined(idle.contrast, state?.contrast);
      },
      get border() {
        return firstDefined(idle.border, state?.border, state?.foreground);
      },
    };
  }
}
