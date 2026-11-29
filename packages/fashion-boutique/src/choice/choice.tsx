import { createGuid, firstDefined } from "@zthun/helpful-fn";
import { useAmbassadorState } from "@zthun/helpful-react";
import { castArray, first, identity } from "lodash-es";
import type { ReactNode } from "react";
import { useMemo } from "react";

import type { IZComponentDisabled } from "../component/component-disabled.mjs";
import type { IZComponentLabel } from "../component/component-label.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentOrientation } from "../component/component-orientation.mjs";
import type { IZComponentRequired } from "../component/component-required.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import type { IZComponentValue } from "../component/component-value.mjs";

/**
 * A selectable option paired with a render key and a selection value.
 */
export interface IZChoiceOption<O = any, V = O> {
  /**
   * The generated key used for rendering the option.
   */
  key: string;
  /**
   * The value produced by the identifier function.
   */
  value: V;
  /**
   * The original object supplied as an option.
   */
  option: O;
}

/**
 * Shared props for selecting one or more options.
 */
export interface IZChoice<O = any, V = O>
  extends
    IZComponentDisabled,
    IZComponentStyle,
    IZComponentValue<V[] | V | null>,
    IZComponentLabel,
    IZComponentRequired,
    IZComponentOrientation,
    IZComponentName {
  /**
   * Allows multiple selected values when enabled.
   */
  multiple?: boolean;
  /**
   * Hides the clear affordance in controls that support clearing.
   */
  indelible?: boolean;
  /**
   * The selectable options.
   */
  options?: Array<O>;

  /**
   * Maps an option to its selection value. Defaults to the option itself.
   */
  identifier?: (option: O) => V;
  /**
   * Converts an option to a text label. Defaults to its string representation.
   */
  display?: (option: O) => string;
  /**
   * Renders an option as React content. Defaults to its text label.
   */
  renderOption?: (option: O) => ReactNode;
}

/**
 * The normalized options and selection operations returned by the choice hook.
 */
export interface IZChoiceApi<O, V> {
  /**
   * The normalized options in the order supplied.
   */
  readonly choices: IZChoiceOption<O, V>[];
  /**
   * Looks up a normalized option by its source object, value, or generated key.
   */
  readonly lookup: Map<O | V | string, IZChoiceOption<O, V>>;
  /**
   * The array of currently selected values.
   */
  readonly value: V[];

  /**
   * Checks whether a value is selected.
   *
   * @param value -
   *        The selection value to check.
   * @returns
   *        Whether the value is in the current selection.
   */
  isValueSelected(value: V): boolean;
  /**
   * Gets the text label for an option.
   *
   * @param option -
   *        The original option.
   * @returns
   *        The text label.
   */
  display(option: O): string;
  /**
   * Gets the rendered content for an option.
   *
   * @param option -
   *        The original option.
   * @returns
   *        The React content for the option.
   */
  render(option: O): ReactNode;
  /**
   * Replaces the current selection.
   *
   * @param value -
   *        The new selection values.
   */
  setValue(value: V[]): void;
  /**
   * Selects or deselects a value in multiple mode, or selects a new value in single mode.
   *
   * @param value -
   *        The selection value to change.
   */
  toggleValue(value: V): void;
}

/**
 * Imports the common foundation for all choice components.
 *
 * @param props -
 *        The properties for a choice component.
 *
 * @returns
 *        The API to render a choice component.
 */
export function useChoice<O = any, V = O>(
  props: IZChoice<O, V>,
): IZChoiceApi<O, V> {
  const {
    value,
    onValueChange,
    options = [],
    identifier = identity,
    display = _display,
    multiple,
    renderOption = display,
  } = props;

  const _value: V[] | undefined =
    value === undefined ? undefined : castArray(firstDefined([], value));

  const _onValueChange = (val: V[]) => {
    if (!val.length) {
      onValueChange?.call(null, null);
      return;
    }

    if (multiple) {
      onValueChange?.call(null, val);
      return;
    }

    onValueChange?.call(null, first(val)!);
  };

  const [__value, _setValue] = useAmbassadorState(_value, _onValueChange, []);

  const [choices, lookup] = useMemo(_choices, [options, identifier]);

  function _choices(): [
    IZChoiceOption<O, V>[],
    Map<O | V | string, IZChoiceOption<O, V>>,
  ] {
    const optionList = options.map<IZChoiceOption<O, V>>((op) => ({
      key: createGuid(),
      value: identifier(op) as V,
      option: op,
    }));

    const lookup = new Map<O | V | string, IZChoiceOption<O, V>>();

    optionList.forEach((op) => {
      lookup.set(op.option, op);
      lookup.set(op.value, op);
      lookup.set(op.key, op);
    });

    return [optionList, lookup];
  }

  function _display(option: O) {
    return String(option);
  }

  function isValueSelected(candidate: V) {
    return !!__value && __value.indexOf(candidate) >= 0;
  }

  function toggleValue(candidate: V) {
    const selected = isValueSelected(candidate);

    if (!multiple && selected) {
      return;
    }

    let next: V[] = firstDefined([], __value);

    if (selected) {
      next = next.filter((current) => current !== candidate);
    } else {
      next = multiple ? [...next, candidate] : [candidate];
    }

    _setValue(next);
  }

  return {
    choices,
    lookup,
    value: __value,

    display,
    render: renderOption,
    isValueSelected,
    toggleValue,
    setValue: _setValue,
  };
}
