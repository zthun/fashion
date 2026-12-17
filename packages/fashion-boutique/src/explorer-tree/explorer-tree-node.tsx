import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZColorPicker } from "@zthun/fashion-theme";
import { css, cssJoinDefined, ZOrientation } from "@zthun/helpful-fn";
import { useAmbassadorState, useKeyboardActivate } from "@zthun/helpful-react";
import type { KeyboardEvent, MouseEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import type { IZComponentAvatar } from "../component/component-avatar.mjs";
import type { IZComponentHeading } from "../component/component-heading.mjs";
import type { IZComponentHierarchy } from "../component/component-hierarchy.mjs";
import type { IZComponentName } from "../component/component-name.mjs";
import type { IZComponentStyle } from "../component/component-style.mjs";
import { useExplorer } from "../explorer/use-explorer.mjs";
import { ZIconFontAwesome } from "../icon/icon-font-awesome.js";
import { ZStack } from "../stack/stack.js";
import { useFashionTailor, useFashionTheme } from "../theme/fashion.mjs";
import { useCss } from "../theme/styled.js";
import { ZParagraph } from "../typography/typography.js";

/**
 * Props that apply to leaf nodes in an Explorer tree.
 */
export interface IZExplorerLeafNode {
  /**
   * Highlights a leaf node. A branch derives its highlight from its
   * descendants when the sidebar or branch is collapsed.
   */
  highlight?: boolean;

  /**
   * Called when an interactive leaf receives a click or the focused leaf
   * receives Enter or Space.
   */
  onActivate?: (
    e: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>,
  ) => void;
}

/**
 * Props that control the expansion of branches in an Explorer tree.
 */
export interface IZExplorerBranchNode {
  /**
   * Controls the branch's expansion. An uncontrolled branch starts expanded.
   */
  expanded?: boolean;

  /**
   * Called when the branch requests a change in expansion.
   */
  onExpandedChange?: (expanded: boolean) => void;
}

/**
 * Properties for the {@link ZExplorerTreeNode} component.
 */
export interface IZExplorerTreeNode
  extends
    IZComponentAvatar,
    Pick<IZComponentHeading, "heading">,
    IZComponentHierarchy,
    IZComponentStyle,
    IZComponentName,
    IZExplorerLeafNode,
    IZExplorerBranchNode {
  /**
   * Removes the node from pointer interaction and keyboard tab order.
   */
  nonInteractive?: boolean;
}

const createDummyElement = () => document.createElement("div");

/**
 * Renders a leaf or branch in an Explorer sidebar.
 *
 * A node with children acts as a branch. Activating a branch while the
 * sidebar is collapsed opens the sidebar and expands the branch.
 *
 * @param props -
 *        The node content, appearance, and interaction settings.
 */
export function ZExplorerTreeNode({
  highlight,
  nonInteractive,
  avatar,
  heading,
  children,
  className,
  expanded,
  name,
  onExpandedChange,
  onActivate,
}: IZExplorerTreeNode) {
  const { primary } = useFashionTheme();
  const tailor = useFashionTailor();
  const picker = new ZColorPicker(primary);
  const childrenRef = useRef<HTMLDivElement>(createDummyElement());

  const { expanded: isExplorerExpanded, overlay, toggle } = useExplorer();
  const [_expanded, setExpanded] = useAmbassadorState(
    expanded,
    onExpandedChange,
    true,
  );

  const isLeaf = !children;

  const hasHighlightedChildren = useCallback(() => {
    const query = '.ZExplorerTreeNode-root[data-highlighted="true"]';
    const highlighted = childrenRef.current.querySelector(query);
    return highlighted != null;
  }, []);

  const hasHighlightedChildrenRef = useRef(hasHighlightedChildren);
  hasHighlightedChildrenRef.current = hasHighlightedChildren;

  const [isAnyChildHighlighted, setIsAnyChildHighlighted] = useState(
    hasHighlightedChildren,
  );

  useEffect(() => {
    const update = () => {
      const { current: _hasHighlightedChildren } = hasHighlightedChildrenRef;
      const isAnyChildHighlighted = _hasHighlightedChildren();
      setIsAnyChildHighlighted(isAnyChildHighlighted);
    };

    const observer = new MutationObserver(update);
    observer.observe(childrenRef.current, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-highlighted"],
    });

    update();

    return () => observer.disconnect();
  }, []);

  const _highlighted =
    (isLeaf && highlight) ||
    (!isLeaf && isAnyChildHighlighted && (!isExplorerExpanded || !_expanded));

  const _className = useCss(css`
    .ZExplorerTreeNode-content {
      pointer-events: ${nonInteractive ? "none" : "auto"};
      background: ${_highlighted ? picker.idle.background : "transparent"};
      border-radius: ${tailor.rounding(ZSizeFixed.Small)};
      cursor: pointer;
      padding: ${tailor.gap(ZSizeFixed.ExtraSmall)};
      margin-bottom: ${tailor.gap(ZSizeFixed.ExtraSmall)};
    }

    .ZExplorerTreeNode-content:focus {
      outline: ${tailor.thickness(ZSizeFixed.Small)} solid
        ${picker.focus.border};
    }

    .ZExplorerTreeNode-content:hover {
      background: ${picker.hover.background};
      color: ${picker.hover.contrast};
    }

    .ZExplorerTreeNode-content:active {
      background: ${picker.active.background};
    }

    .ZExplorerTreeNode-heading {
      flex-grow: 1;
      min-width: 0;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .ZExplorerTreeNode-children {
      padding-left: ${tailor.gap(ZSizeFixed.Medium)};
    }
  `);

  const handleActivate = useCallback(
    (e: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
      e.preventDefault();

      if (isLeaf) {
        onActivate?.(e);

        if (overlay && isExplorerExpanded) {
          toggle?.(false);
        }

        return;
      }

      // We have a branch - branches have two flows -
      // if the parent explorer is collapsed, we will expand it
      // and expand the branch if it isn't already.  If the explorer
      // is open, we toggle the expansion state.
      if (!isExplorerExpanded) {
        toggle?.(true);
        setExpanded(true);
        return;
      }

      setExpanded((e) => !e);
    },
    [onActivate, isLeaf, setExpanded, toggle, isExplorerExpanded, overlay],
  );

  const { onKey, tabIndex } = useKeyboardActivate(
    nonInteractive ? undefined : handleActivate,
  );

  const renderAvatar = () => {
    return avatar == null ? null : (
      <div className="ZExplorerTreeNode-avatar">{avatar}</div>
    );
  };

  const renderHeading = () => {
    return heading == null || !isExplorerExpanded ? null : (
      <ZParagraph className="ZExplorerTreeNode-heading" compact Element="div">
        {heading}
      </ZParagraph>
    );
  };

  const renderSuffix = () => {
    if (!isExplorerExpanded || isLeaf) {
      return null;
    }

    const name = _expanded ? "caret-down" : "caret-right";

    return (
      <ZIconFontAwesome
        className="ZExplorerTreeNode-expander"
        name={name}
        width={ZSizeFixed.ExtraSmall}
      />
    );
  };

  const renderChildren = () => {
    const isHidden = !_expanded || isLeaf || !isExplorerExpanded;
    const display = isHidden ? "none" : "block";

    return (
      <div
        className="ZExplorerTreeNode-children"
        style={{ display }}
        ref={childrenRef}
      >
        {children}
      </div>
    );
  };

  return (
    <ZStack
      className={cssJoinDefined(
        "ZExplorerTreeNode-root",
        className,
        _className,
      )}
      name={name}
      data-expanded={isExplorerExpanded && _expanded}
      data-highlighted={_highlighted}
    >
      <ZStack
        className="ZExplorerTreeNode-content"
        orientation={ZOrientation.Horizontal}
        align={{ items: "center" }}
        justify={{ content: isExplorerExpanded ? "flex-start" : "center" }}
        gap={ZSizeFixed.ExtraSmall}
        onClick={handleActivate}
        onKeyDown={onKey}
        tabIndex={tabIndex}
      >
        {renderAvatar()}
        {renderHeading()}
        {renderSuffix()}
      </ZStack>

      {renderChildren()}
    </ZStack>
  );
}
