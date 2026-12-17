import {
  type IZCircusDriver,
  type IZCircusSetup,
  ZCircusActBuilder,
  ZCircusBy,
  ZCircusDestroy,
} from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { ZFashionDevice } from "@zthun/fashion-tailor";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ZExplorerTreeNodeComponentModel } from "../explorer-tree/explorer-tree-node.cm.js";
import { ZExplorerTreeNode } from "../explorer-tree/explorer-tree-node.js";
import { ZExplorerComponentModel } from "./explorer.cm.mjs";
import type { IZExplorer } from "./explorer.js";
import { ZExplorer } from "./explorer.js";

describe("ZExplorer", () => {
  const device = new ZFashionDevice();
  let _renderer: IZCircusSetup;
  let _driver: IZCircusDriver;

  beforeEach(() => {
    vi.stubGlobal("innerWidth", device.xl);
  });

  afterEach(() => ZCircusDestroy.sequential(_driver, _renderer));

  const createTestTarget = async (props?: Partial<IZExplorer>) => {
    const element = <ZExplorer {...props} />;

    _renderer = new ZCircusSetupRenderer(element);
    _driver = await _renderer.setup();

    return ZCircusBy.first(_driver, ZExplorerComponentModel);
  };

  describe("Sidebar", () => {
    it.each([
      [device.md, false],
      [device.md + 1, true],
    ] as const)(
      "should close on leaf activation only in overlay mode at %i pixels",
      async (width, expanded) => {
        // Arrange.
        vi.stubGlobal("innerWidth", width);
        const onActivate = vi.fn();
        const sidebar = (
          <ZExplorerTreeNode heading="Theme" onActivate={onActivate} />
        );
        const target = await createTestTarget({ sidebar });
        await target.open();
        const item = await ZCircusBy.first(
          _driver,
          ZExplorerTreeNodeComponentModel,
        );

        // Act.
        await item.click();

        // Assert.
        expect(await target.expanded()).toBe(expanded);
      },
    );

    it("should render the content in the sidebar", async () => {
      // Arrange.
      const sidebar = "Sidebar content";
      const target = await createTestTarget({ sidebar });

      // Act.
      const content = await target.sidebar();
      const actual = await content.text();

      // Assert.
      expect(actual).toContain(sidebar);
    });
  });

  describe("Main", () => {
    it("should render the main content", async () => {
      // Arrange.
      const main = "Main content";
      const target = await createTestTarget({ children: main });

      // Act.
      const content = await target.main();
      const actual = await content.text();

      // Assert.
      expect(actual).toContain(main);
    });
  });

  describe("Expansion", () => {
    it.each([device.md + 1, device.lg + 1])(
      "should start expanded at %i pixels above md",
      async (width) => {
        // Arrange.
        vi.stubGlobal("innerWidth", width);
        const target = await createTestTarget();

        // Act.
        const actual = await target.expanded();

        // Assert.
        expect(actual).toBe(true);
      },
    );

    it.each([device.md, device.sm, device.xs])(
      "should start collapsed at %i pixels on md or smaller viewports",
      async (width) => {
        // Arrange.
        vi.stubGlobal("innerWidth", width);
        const target = await createTestTarget();

        // Act.
        const actual = await target.expanded();

        // Assert.
        expect(actual).toBe(false);
      },
    );

    it("should be expanded when the expanded prop is true", async () => {
      // Arrange.
      vi.stubGlobal("innerWidth", device.md);
      const target = await createTestTarget({ expanded: true });

      // Act.
      const actual = await target.expanded();

      // Assert.
      expect(actual).toBeTruthy();
    });

    it("should be collapsed when the expanded prop is false", async () => {
      // Arrange.
      vi.stubGlobal("innerWidth", device.md + 1);
      const target = await createTestTarget({ expanded: false });

      // Act.
      const actual = await target.expanded();

      // Assert.
      expect(actual).toBeFalsy();
    });

    it("should raise the onExpandedChange when the expansion toggles", async () => {
      // Arrange.
      const onExpandedChange = vi.fn();
      const target = await createTestTarget({
        expanded: true,
        onExpandedChange,
      });

      // Act.
      await target.open(false);

      // Assert.
      expect(onExpandedChange).toHaveBeenCalledWith(false);
    });

    it("should expand when the expand button is clicked while collapsed", async () => {
      // Arrange.
      const target = await createTestTarget();
      await target.open(false);

      // Act.
      await target.open(true);
      const actual = await target.expanded();

      // Assert.
      expect(actual).toBeTruthy();
    });

    it("should collapse when the expand button is clicked while expanded", async () => {
      // Arrange.
      const target = await createTestTarget();
      await target.open(true);

      // Act.
      await target.open(false);
      const actual = await target.expanded();

      // Assert.
      expect(actual).toBeFalsy();
    });
  });

  describe("Backdrop", () => {
    it("should close the sidebar when clicked", async () => {
      // Arrange.
      vi.stubGlobal("innerWidth", device.sm);
      const target = await createTestTarget();
      await target.open();

      // Act.
      const click = new ZCircusActBuilder().click().build();
      const backdrop = await target.backdrop();
      await backdrop?.perform(click);
      const actual = await target.expanded();

      // Assert.
      expect(actual).toBeFalsy();
    });
  });
});
