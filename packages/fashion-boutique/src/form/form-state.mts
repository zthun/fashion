import { noop } from "lodash-es";
import { createContext, use } from "react";

/**
 * The committed form value, editable draft, and state update callbacks.
 */
export interface IZFormState {
  /**
   * The last committed value.
   */
  original: object;
  /**
   * The current draft value.
   */
  current: object;

  /**
   * Replaces the draft with the supplied object.
   */
  setCurrent: (current: object) => void;
  /**
   * A reset callback. The built-in form handles native reset events separately and leaves this callback as a no-op.
   */
  reset(): void;
}

function createState(): IZFormState {
  return {
    original: {},
    current: {},
    setCurrent: noop,
    reset: noop,
  };
}

/**
 * Provides the form state to descendant fields and controls.
 */
export const ZFormStateContext = createContext<IZFormState>(createState());
/**
 * Reads the committed value and draft from the nearest form provider.
 */
export const useFormState = () => use(ZFormStateContext);
