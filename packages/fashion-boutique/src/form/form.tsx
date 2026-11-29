import { useAmbassadorState, useSyncState } from "@zthun/helpful-react";
import { noop } from "lodash-es";
import { type FormEvent, useCallback, useMemo } from "react";

import { type IZComponentHierarchy, type IZComponentValue } from "../index.mjs";
import type { IZFormState } from "./form-state.mjs";
import { ZFormStateContext } from "./form-state.mjs";

/**
 * Props for a form with a committed object value and editable child fields.
 */
export interface IZForm
  extends IZComponentValue<object>, IZComponentHierarchy {}

/**
 * Renders a form that commits the draft on submit and restores the committed value on reset.
 *
 * @param props -
 *        The committed value, change callback, and form content.
 */
export function ZForm(props: IZForm) {
  const { children, value, onValueChange } = props;
  const [original, setOriginal] = useAmbassadorState<object>(
    value,
    onValueChange,
    {},
  );
  const [current, setCurrent] = useSyncState(original);

  const reset = useCallback(noop, []);

  const state = useMemo<IZFormState>(
    () => ({ original, current, setCurrent, reset }),
    [original, current, setCurrent, reset],
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOriginal(current);
  };

  const handleReset = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCurrent(original);
  };

  return (
    <ZFormStateContext value={state}>
      <form
        className="ZForm-root"
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        {children}
      </form>
    </ZFormStateContext>
  );
}
