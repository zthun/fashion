import { ZSizeVaried } from "@zthun/fashion-tailor";
import {
  getHttpCodeDescription,
  getHttpCodeName,
  ZHttpCodeClient,
} from "@zthun/webigail-http";

import { ZButton } from "../button/button.js";
import { ZCard } from "../card/card.js";
import { ZFullScreen } from "../full-screen/full-screen.js";
import { ZGrid } from "../grid/grid.js";
import { useNavigate } from "../router/router-dom.mjs";
import { useFashionTheme } from "../theme/fashion.mjs";
import { ZParagraph } from "../typography/typography.js";
import { ZSadFace } from "./sad-face.js";

/**
 * Props for a missing-page view with a link home.
 */
export interface IZNotFound {
  /**
   * The route opened by the home button.
   */
  home?: string;
}

/**
 * Renders a missing-page message and a button to return home.
 *
 * @param props -
 *        The optional home destination and appearance props.
 */
export function ZNotFound(props: IZNotFound) {
  const { home = "/" } = props;
  const description = getHttpCodeDescription(ZHttpCodeClient.NotFound);
  const name = getHttpCodeName(ZHttpCodeClient.NotFound);
  const title = `${name} (${ZHttpCodeClient.NotFound})`;
  const navigate = useNavigate();
  const { error } = useFashionTheme();

  return (
    <ZFullScreen>
      <ZGrid
        className="ZNotFound-root"
        justify={{ content: "center" }}
        align={{ content: "center" }}
        height={ZSizeVaried.Full}
      >
        <ZCard
          TitleProps={{
            avatar: <ZSadFace />,
            heading: title,
          }}
          footer={
            <ZButton
              className="ZNotFound-back"
              name="return-home"
              label="Return home"
              width={ZSizeVaried.Full}
              fashion={error}
              onClick={() => navigate(home)}
            />
          }
        >
          <ZParagraph className="ZNotFound-description">
            {description}
          </ZParagraph>
        </ZCard>
      </ZGrid>
    </ZFullScreen>
  );
}
