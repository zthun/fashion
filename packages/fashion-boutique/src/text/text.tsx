import { ZCircusKeyboardQwerty } from "@zthun/cirque";
import { firstDefined } from "@zthun/helpful-fn";
import { useSyncState } from "@zthun/helpful-react";
import { get, noop } from "lodash-es";
import type { InputEvent, KeyboardEvent } from "react";
import { useId } from "react";

import type { IZComponentAdornment } from "../component/component-adornment.mjs";
import type { IZComponentDisabled } from "../component/component-disabled.mjs";
import type { IZComponentFashion } from "../component/component-fashion.mjs";
import type { IZComponentLabel } from "../component/component-label.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentOrientation } from "../component/component-orientation.mjs";
import type { IZComponentRequired } from "../component/component-required.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentValue } from "../component/component-value.mjs";

/**
 * Represents an input for free form text
 */
export interface IZText
  extends
    IZComponentDisabled,
    IZComponentName,
    IZComponentFashion,
    IZComponentValue<string>,
    IZComponentLabel,
    IZComponentAdornment,
    IZComponentOrientation,
    IZComponentRequired,
    IZComponentStyle {
  /**
   * Makes the input non-editable while preserving its value.
   */
  readOnly?: boolean;
  /**
   * Text shown while the control is empty.
   */
  placeholder?: string;
}

function onChange(
  current: string,
  value: string,
  onValueChange: (val: string) => void,
) {
  if (current !== value) {
    onValueChange(current);
  }
}

/**
 * Constructs a TextFieldProps object based on the props for an IZText component.
 *
 * @param props -
 *        The properties for the IZText component.
 *
 * @returns
 *        The JSX to render the component.
 */
export function useText<T extends HTMLElement & { value: string }>(
  props: IZText,
) {
  const {
    name,
    disabled,
    value,
    required,
    placeholder,
    readOnly,
    onValueChange = noop,
  } = props;
  const id = useId();
  const [current, setCurrent] = useSyncState(value);

  return {
    disabled,
    value: firstDefined("", current),
    name,
    required,
    placeholder: placeholder,
    readOnly,
    id,
    onBlur: () => onChange(current || "", value || "", onValueChange),
    onInput: (e: InputEvent<T>) => setCurrent(e.currentTarget.value),
  };
}

/**
 * Constructs a keyboard handler that commits the  value when the enter key is pressed.
 *
 * @param props -
 *        The text properties.
 * @param onKeyDown -
 *        A different key down handler that
 *
 * @returns
 *        A new function that handles the event key in addition to the
 *        other key handler.
 *
 */
export function withEnterCommit(
  props: IZText,
  onKeyDown: (e: KeyboardEvent<HTMLElement>) => any = noop,
) {
  const { value, onValueChange = noop } = props;

  return (e: KeyboardEvent<HTMLElement>) => {
    onKeyDown(e);

    if (!e.defaultPrevented && e.code === ZCircusKeyboardQwerty.enter.code) {
      const current = get(e.target, "value", "");
      onChange(current || "", value || "", onValueChange);
    }
  };
}
