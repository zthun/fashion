import { cssJoinDefined } from "@zthun/helpful-fn";
import { useKeyboardActivate } from "@zthun/helpful-react";

import type { IZIcon } from "./icon.mjs";
import { useIconProvider, useIconStyles } from "./icon.mjs";

/**
 * The stylesheet URL for the Material Icons provider.
 */
export const ZIconMaterialProvider =
  "https://fonts.googleapis.com/icon?family=Material+Icons";
/**
 * The vendor identifier for Material Icons.
 */
export const ZIconMaterialVendor = "material";

/**
 * Renders a Material icon by name.
 *
 * @param props -
 *        The icon name, appearance, and interaction props.
 */
export function ZIconMaterial(props: IZIcon) {
  const { name, fashion, className, onClick } = props;
  const _className = useIconStyles(props);
  useIconProvider(ZIconMaterialProvider);
  const { onKey, tabIndex } = useKeyboardActivate(onClick);

  return (
    <span
      className={cssJoinDefined(
        "ZIcon-root",
        "ZIcon-material",
        "material-icons",
        className,
        _className,
      )}
      onClick={onClick}
      onKeyDown={onKey}
      tabIndex={tabIndex}
      data-fashion={fashion?.name}
      data-name={name}
      data-vendor={ZIconMaterialVendor}
    >
      {name}
    </span>
  );
}
