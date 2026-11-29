import { ZSizeFixed } from "@zthun/fashion-tailor";
import { type IZDataRequest, ZDataRequestBuilder } from "@zthun/helpful-query";
import { useAmbassadorState } from "@zthun/helpful-react";
import type { MouseEvent } from "react";

import { type IZButton, ZButton } from "../button/button.js";
import type { IZComponentValue } from "../component/component-value.mjs";
import { ZIconFontAwesome } from "../icon/icon-font-awesome.js";
import { useFashionTheme } from "../theme/fashion.mjs";

/**
 * Props for refreshing a data request.
 */
export interface IZRefresh extends IZComponentValue<IZDataRequest> {
  /**
   * Props passed to the underlying refresh button.
   */
  ButtonProps?: IZButton;
}

/**
 * Renders a button that rebuilds the current request to trigger a refresh.
 *
 * @param props -
 *        The request, change callback, and button props.
 */
export function ZRefresh(props: IZRefresh) {
  const { secondary } = useFashionTheme();
  const { ButtonProps = {}, value, onValueChange } = props;

  const [, setRequest] = useAmbassadorState(
    value,
    onValueChange,
    new ZDataRequestBuilder().build(),
  );

  const handleActivate = (e: MouseEvent<HTMLButtonElement>) => {
    const { onClick } = ButtonProps;

    onClick?.call(null, e);
    setRequest((r) => new ZDataRequestBuilder().copy(r).build());
  };

  return (
    <ZButton
      fashion={secondary}
      label={<ZIconFontAwesome name="refresh" width={ZSizeFixed.ExtraSmall} />}
      {...ButtonProps}
      onClick={handleActivate}
    />
  );
}
