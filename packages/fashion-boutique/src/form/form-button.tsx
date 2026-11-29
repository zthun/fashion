import { startCase } from "lodash-es";
import { useMemo } from "react";

import { type IZButton, ZButton } from "../button/button.js";
import { useFashionTheme } from "../theme/fashion.mjs";
import { useFormState } from "./form-state.mjs";

/**
 * Props for a button that controls a Fashion form.
 */
export interface IZFormButtonSubmit {
  /**
   * The native form action for this button.
   */
  type?: "reset" | "submit";
  /**
   * Props passed to the underlying button.
   */
  ButtonProps?: Omit<IZButton, "type" | "onClick" | "disabled">;
}

/**
 * Renders a button that submits or resets the parent form.
 *
 * @param props -
 *        The native form action and button appearance props.
 */
export function ZFormButton(props: IZFormButtonSubmit) {
  const { ButtonProps, type = "submit" } = props;

  const { primary, secondary } = useFashionTheme();
  const { current, original } = useFormState();
  const fashion = type === "reset" ? secondary : primary;
  const label = startCase(type);
  const dirty = useMemo(
    () => JSON.stringify(current) !== JSON.stringify(original),
    [current, original],
  );

  return (
    <div className="ZFormButton-root" data-name={type}>
      <ZButton
        label={label}
        fashion={fashion}
        {...ButtonProps}
        type={type}
        disabled={!dirty}
      />
    </div>
  );
}
