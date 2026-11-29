import { ZCircusKeyboardQwerty } from "@zthun/cirque";
import { sleep } from "@zthun/helpful-fn";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useCallback, useEffect } from "react";

import type { IZComponentCompact } from "../component/component-compact.mjs";
import type { IZComponentFashion } from "../component/component-fashion.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";

/**
 * Shared props for Fashion components backed by a native dialog.
 */
export interface IZDialog
  extends
    IZComponentFashion,
    IZComponentHierarchy,
    IZComponentName,
    IZComponentCompact,
    IZComponentStyle {
  /**
   * Controls whether the dialog is open.
   */
  open: boolean;
  /**
   * Prevents dismissal through Escape or a click outside the dialog.
   */
  persistent?: boolean;

  /**
   * Called after the dialog closes.
   */
  onClose?: () => void;

  /**
   * Renders the optional header.
   */
  renderHeader?: () => ReactNode;
  /**
   * Renders the optional footer.
   */
  renderFooter?: () => ReactNode;
}

/**
 * Options for synchronizing a native dialog with component state.
 */
export interface IUseDialogOptions {
  /**
   * Runs after the dialog opens and before it receives focus.
   */
  onAfterOpen?: () => Promise<void>;
}

/**
 * Synchronizes a native dialog with its open prop and supplies dismissal handlers.
 *
 * @param current -
 *        The native dialog element, or null before it is mounted.
 * @param props -
 *        The dialog state and dismissal props.
 * @param options -
 *        The optional action to perform after opening.
 * @returns
 *        Handlers for backdrop clicks and Escape.
 */
export function useDialog(
  current: HTMLDialogElement | null,
  props: IZDialog,
  options: IUseDialogOptions = {},
) {
  const { open, onClose, persistent } = props;
  const { onAfterOpen } = options;

  const show = useCallback(() => {
    void (async (dialog) => {
      dialog?.showModal();
      await onAfterOpen?.call(null);
      dialog?.focus();
    })(current);
  }, [current, onAfterOpen]);

  const hide = useCallback(() => {
    void (async (dialog) => {
      if (!dialog?.open) {
        // Already closed
        return;
      }

      dialog.classList.add("closing");
      await sleep(150);
      dialog.close();
      dialog.classList.remove("closing");
      onClose?.call(null);
    })(current);
  }, [current, onClose]);

  // This next bit is nearly impossible to test without modification
  // to circus to click on an offset of the body.  Can be done, but not available
  // at the moment.
  /* v8 ignore start --@preserve */
  /* istanbul ignore next --@preserve */
  const closeOnBackdropClick = (e: MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();

    const inside =
      r.top <= e.clientY &&
      e.clientY <= r.bottom &&
      r.left <= e.clientX &&
      e.clientX <= r.right;

    if (!inside && !persistent) {
      hide();
    }
  };
  /* v8 ignore end */

  const closeOnEscapeKey = (e: KeyboardEvent) => {
    if (e.code !== ZCircusKeyboardQwerty.escape.code) {
      return;
    }

    e.preventDefault();

    if (persistent) {
      return;
    }

    hide();
  };

  useEffect(() => {
    if (open) {
      show();
    } else {
      hide();
    }
  }, [open, show, hide]);

  return { closeOnBackdropClick, closeOnEscapeKey };
}
