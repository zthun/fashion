import { ZSizeFixed } from "@zthun/fashion-tailor";
import { type IZDataRequest, ZDataRequestBuilder } from "@zthun/helpful-query";
import { useAmbassadorState } from "@zthun/helpful-react";

import type { IZComponentLabel } from "../component/component-label.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentValue } from "../component/component-value.mjs";
import { ZIconFontAwesome } from "../icon/icon-font-awesome.js";
import { ZTextInput } from "../text/text-input.js";

/**
 * Props for editing the search text in a data request.
 */
export interface IZSearch
  extends IZComponentValue<IZDataRequest>, IZComponentLabel, IZComponentName {}

/**
 * Renders a search field that updates a data request and returns it to its first page.
 *
 * @param props -
 *        The request and change callback.
 */
export function ZSearch(props: IZSearch) {
  const { label = "Search", name, value, onValueChange } = props;

  const [request, setRequest] = useAmbassadorState(
    value,
    onValueChange,
    new ZDataRequestBuilder().build(),
  );

  const handleSearch = (search: string) => {
    setRequest((r) =>
      new ZDataRequestBuilder().copy(r).search(search).page(1).build(),
    );
  };

  return (
    <ZTextInput
      label={label}
      className="ZRequestSearch-root"
      value={request.search}
      onValueChange={handleSearch}
      suffix={<ZIconFontAwesome name="search" width={ZSizeFixed.ExtraSmall} />}
      name={name}
    />
  );
}
