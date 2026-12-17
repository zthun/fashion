import { createContext, use } from "react";

/**
 * The Explorer sidebar state and control exposed to descendants.
 */
export interface IZExplorerApi {
  /**
   * Whether the sidebar is expanded.
   */
  expanded?: boolean;

  /**
   * Whether the expanded sidebar overlays the main content.
   */
  overlay?: boolean;

  /**
   * Flips the sidebar when called without an argument, or sets the requested expansion state.
   */
  toggle?: (expanded?: boolean) => void;
}

/**
 * Provides the Explorer sidebar state and control to descendants.
 */
export const ZExplorerContext = createContext<IZExplorerApi>({});
/**
 * Reads the nearest Explorer sidebar state and control. Outside an Explorer it returns an empty object.
 */
export const useExplorer = () => use(ZExplorerContext);
