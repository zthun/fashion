import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZColorPicker } from "@zthun/fashion-theme";
import { css, cssJoinDefined } from "@zthun/helpful-fn";

import { ZLabeled } from "../label/labeled.js";
import { useFashionTailor, useFashionTheme } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";
import type { IZChoice, IZChoiceOption } from "./choice.js";
import { useChoice } from "./choice.js";

/**
 * Renders options as toggle controls.
 *
 * @param props -
 *        The options, current selection, and rendering callbacks.
 */
export function ZChoiceToggle<O, V>(props: IZChoice<O, V>) {
  const {
    className,
    label,
    disabled,
    multiple,
    name,
    indelible,
    orientation,
    required,
  } = props;
  const {
    choices,
    value,
    display,
    render,
    setValue,
    isValueSelected,
    toggleValue,
  } = useChoice(props);
  const { component, secondary, error } = useFashionTheme();
  const tailor = useFashionTailor();
  const picker = new ZColorPicker(secondary);

  const _className = useCss(css`
    .ZChoice-options {
      align-items: stretch;
      display: flex;
      flex-wrap: nowrap;
    }

    .ZChoice-option {
      color: ${component.idle.contrast};
      cursor: pointer;
      background: ${component.idle.background};
      border-style: solid;
      border-width: ${tailor.thickness(ZSizeFixed.ExtraSmall)};
      padding: ${tailor.gap(ZSizeFixed.Small)};
    }

    .ZChoice-option:first-child {
      border-top-left-radius: ${tailor.rounding(ZSizeFixed.ExtraSmall)};
      border-bottom-left-radius: ${tailor.rounding(ZSizeFixed.ExtraSmall)};
    }

    .ZChoice-option:last-child {
      border-top-right-radius: ${tailor.rounding(ZSizeFixed.ExtraSmall)};
      border-bottom-right-radius: ${tailor.rounding(ZSizeFixed.ExtraSmall)};
    }

    .ZChoice-value {
      background: ${picker.idle.background};
      color: ${picker.idle.contrast};
    }

    .ZChoice-option:hover,
    .ZChoice-value:hover {
      background: ${picker.hover.background};
      color: ${picker.hover.contrast};
    }

    .ZChoice-clear {
      padding: ${tailor.gap(ZSizeFixed.Small)}
        ${tailor.gap(ZSizeFixed.ExtraSmall)};
    }

    .ZChoice-clear:hover {
      background: ${error.idle.background};
      color: ${error.idle.contrast};
    }

    .ZChoice-option:disabled,
    .ZChoice-clear:disabled {
      opacity: 0.35;
      pointer-events: none;
    }
  `);

  const renderClear = () => {
    if (indelible || !value.length) {
      return null;
    }

    return (
      <button
        className={cssJoinDefined("ZChoice-option", "ZChoice-clear")}
        disabled={disabled}
        onClick={setValue.bind(null, [])}
      >
        X
      </button>
    );
  };

  const renderChoice = (choice: IZChoiceOption<O, V>) => {
    const _value = choice.value as any;
    const _display = display(choice.option);
    const selected = isValueSelected(choice.value);

    const className = cssJoinDefined(
      "ZChoice-option",
      ["ZChoice-value", selected],
      ["ZChoice-remove", !!multiple && selected],
    );

    return (
      <button
        key={choice.key}
        disabled={disabled}
        className={className}
        onClick={() => toggleValue(_value)}
        data-value={choice.value}
      >
        <span title={_display}>{render(choice.option)}</span>
      </button>
    );
  };

  return (
    <ZLabeled
      className={cssJoinDefined(
        "ZChoice-root",
        "ZChoice-toggle",
        "ZChoice-always-open",
        _className,
        className,
      )}
      label={label}
      LabelProps={{ required, className: "ZChoice-label" }}
      name={name}
      orientation={orientation}
    >
      <div className="ZChoice-options">
        {choices.map(renderChoice)}
        {renderClear()}
      </div>
    </ZLabeled>
  );
}
