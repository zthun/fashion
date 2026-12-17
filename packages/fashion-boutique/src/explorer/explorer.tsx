import { ZSizeFixed, ZSizeVaried } from "@zthun/fashion-tailor";
import {
  css,
  cssJoinDefined,
  firstDefined,
  ZOrientation,
} from "@zthun/helpful-fn";
import { useAmbassadorState } from "@zthun/helpful-react";
import type { ReactNode } from "react";
import { useCallback } from "react";

import { ZBanner } from "../banner/banner.js";
import { ZBox } from "../box/box.js";
import type { IZComponentHeading } from "../component/component-heading.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import { useDeviceValue } from "../device/use-device-value.mjs";
import { useDeviceWidth } from "../device/use-device-width.mjs";
import { ZIconFontAwesome } from "../icon/icon-font-awesome.js";
import { ZStack } from "../stack/stack.js";
import {
  useFashionDevice,
  useFashionTailor,
  useFashionTheme,
} from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";
import { ZHidden } from "../visibility/hidden.mjs";
import { ZExplorerContext } from "./use-explorer.mjs";

/**
 * Props for an application layout with a collapsible sidebar
 * and an optional header.
 */
export interface IZExplorer
  extends IZComponentHierarchy, Pick<IZComponentHeading, "heading"> {
  /**
   * The controlled expansion state.
   *
   * An uncontrolled sidebar starts expanded
   * above `md` and collapsed at `md` or below.
   */
  expanded?: boolean;

  /**
   * Content to place in the sidebar.
   */
  sidebar?: ReactNode;

  /**
   * Called when the sidebar requests a change in expansion.
   */
  onExpandedChange?: (value: boolean) => void;
}

/**
 * Renders an optional header banner above the main
 * content and a collapsible sidebar alongside it.
 *
 * At `md` or below, the expanded sidebar overlays the content.
 *
 * @param props -
 *        The sidebar content, optional banner heading, main
 *        content, and expansion controls.
 */
export function ZExplorer({
  children,
  expanded,
  heading,
  onExpandedChange,
  sidebar,
}: IZExplorer) {
  const dw = useDeviceWidth();
  const overlay = useDeviceValue(dw, { xl: false, md: true });
  const [_expanded, setExpanded] = useAmbassadorState(
    expanded,
    onExpandedChange,
    !overlay,
  );

  const toggle = useCallback(
    (expanded?: boolean) => setExpanded((e) => firstDefined(!e, expanded)),
    [setExpanded],
  );

  const { surface } = useFashionTheme();
  const device = useFashionDevice();

  const widthExpanded = "20rem";
  const widthCollapsed = "4rem";
  const width = _expanded ? widthExpanded : widthCollapsed;
  const tailor = useFashionTailor();
  const gap = tailor.gap(ZSizeFixed.Medium);

  const _className = useCss(css`
    .ZExplorer-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      padding: 0;
      border: 0;
      background: rgba(0, 0, 0, 0.33);
      opacity: ${_expanded ? 1 : 0};
      visibility: ${_expanded ? "visible" : "hidden"};
      pointer-events: ${_expanded ? "auto" : "none"};
      transition:
        opacity 200ms ease-in-out,
        visibility 200ms;
      z-index: 5000;
    }

    .ZExplorer-nav {
      position: fixed;
      top: 0;
      bottom: 0;
      width: ${width};
      transition: width 200ms ease-in-out;
      z-index: 5001;
    }

    .ZExplorer-sidebar {
      box-sizing: border-box;
      height: 100%;
      width: 100%;
      overflow: auto;
    }

    .ZExplorer-content {
      padding-left: ${width};
      transition: padding-left 200ms ease-in-out;
    }

    /* Two gaps are for the nav left gap and the right gap offset by the width */
    .ZExplorer-main {
      padding: ${gap};
    }

    ${device.break(ZSizeFixed.Medium)} {
      .ZExplorer-backdrop {
        display: block;
      }

      .ZExplorer-sidebar {
        box-shadow: 0.5rem 0 0.5rem rgba(0, 0, 0, 0.33);
      }

      .ZExplorer-content {
        padding-left: ${widthCollapsed};
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .ZExplorer-nav,
      .ZExplorer-content,
      .ZExplorer-backdrop {
        transition: none;
      }
    }
  `);

  return (
    <ZExplorerContext value={{ expanded: _expanded, overlay, toggle }}>
      <div
        className={cssJoinDefined("ZExplorer-root", _className)}
        data-expanded={_expanded}
      >
        <button
          type="button"
          className="ZExplorer-backdrop"
          aria-label="Close sidebar"
          disabled={!_expanded}
          onClick={() => toggle(false)}
        />
        <nav className="ZExplorer-nav">
          <ZBox
            className="ZExplorer-sidebar"
            fashion={surface}
            padding={ZSizeFixed.ExtraSmall}
          >
            <ZStack
              gap={ZSizeFixed.Small}
              width={ZSizeVaried.Full}
              height={ZSizeVaried.Full}
            >
              <header className="ZExplorer-sidebar-header">
                <ZStack
                  orientation={ZOrientation.Horizontal}
                  justify={{ content: _expanded ? "flex-end" : "center" }}
                  width={ZSizeVaried.Full}
                >
                  <ZIconFontAwesome
                    className="ZExplorer-sidebar-toggler"
                    name={_expanded ? "minus" : "expand"}
                    width={ZSizeFixed.ExtraSmall}
                    onClick={() => toggle()}
                  />
                </ZStack>
              </header>
              <article
                style={{ flexGrow: 1 }}
                className="ZExplorer-sidebar-content"
              >
                {sidebar}
              </article>
            </ZStack>
          </ZBox>
        </nav>

        <div className="ZExplorer-content">
          <ZHidden on={!heading}>
            <header className="ZExplorer-heading">
              <ZBanner fashion={surface}>{heading}</ZBanner>
            </header>
          </ZHidden>

          <main className="ZExplorer-main">{children}</main>
        </div>
      </div>
    </ZExplorerContext>
  );
}
