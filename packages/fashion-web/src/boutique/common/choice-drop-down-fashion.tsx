import type {
  IZComponentName,
  IZComponentValue,
} from "@zthun/fashion-boutique";
import { ZChoiceSelect } from "@zthun/fashion-boutique";
import type { ZFashionName } from "@zthun/fashion-theme";
import {
  ZFashionArea,
  ZFashionContrast,
  ZFashionPriority,
  ZFashionSeverity,
} from "@zthun/fashion-theme";
import { identity, startCase } from "lodash-es";

/**
 * Props for choosing a color scheme from the active theme.
 */
export interface IZChoiceDropDownFashion
  extends IZComponentValue<ZFashionName>, IZComponentName {}

/**
 * A drop down that allows the user to select a fashion from the theme.
 *
 * @param props -
 *        The properties for this component.
 *
 * @returns
 *        The jsx to render the component.
 */
export function ZChoiceDropDownFashion(props: IZChoiceDropDownFashion) {
  const { value, onValueChange, name } = props;
  const designs = [
    ...Object.values(ZFashionPriority),
    ...Object.values(ZFashionSeverity),
    ...Object.values(ZFashionArea),
    ...Object.values(ZFashionContrast),
  ];

  return (
    <ZChoiceSelect
      label="Fashion"
      value={value}
      onValueChange={onValueChange}
      options={designs}
      renderOption={startCase}
      identifier={identity}
      name={name}
    />
  );
}
