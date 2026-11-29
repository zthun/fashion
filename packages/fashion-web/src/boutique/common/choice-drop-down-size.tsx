import type {
  IZComponentName,
  IZComponentValue,
} from "@zthun/fashion-boutique";
import { ZChoiceSelect } from "@zthun/fashion-boutique";
import type { ZSize } from "@zthun/fashion-tailor";
import { ZSizeFixed, ZSizeVaried, ZSizeVoid } from "@zthun/fashion-tailor";
import { identity, startCase } from "lodash-es";
import type { ReactNode } from "react";

/**
 * Fixed size presets available as dropdown options.
 */
export const ZFixedSizes = Object.values(ZSizeFixed);
/**
 * Content-dependent size presets available as dropdown options.
 */
export const ZVariedSizes = Object.values(ZSizeVaried);
/**
 * No-size presets available as dropdown options.
 */
export const ZVoidSizes = Object.values(ZSizeVoid);

/**
 * Props for choosing a size preset in a demo.
 */
export interface IZChoiceDropDownSize<TSize>
  extends IZComponentValue<TSize>, IZComponentName {
  /**
   * The label shown with the dropdown.
   */
  label: ReactNode;
  /**
   * The size presets offered in the dropdown.
   */
  sizes: TSize[];
}

/**
 * Renders a dropdown for selecting a size preset.
 *
 * @param props -
 *        The properties for this component.
 *
 * @returns
 *        The jsx to render the component.
 */
export function ZChoiceDropDownSize<TSize = ZSize>(
  props: IZChoiceDropDownSize<TSize>,
) {
  const { value, onValueChange, name, sizes, label } = props;

  return (
    <ZChoiceSelect
      label={label}
      value={value}
      onValueChange={onValueChange}
      options={sizes}
      renderOption={(s) => startCase(String(s))}
      identifier={identity}
      name={name}
    />
  );
}
