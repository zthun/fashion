import {
  type IZCircusDriver,
  type IZCircusSetup,
  ZCircusBy,
  ZCircusDestroy,
} from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { ZButtonComponentModel } from "../button/button.cm.mjs";
import { ZButton } from "../button/button.js";
import { ZHidden } from "./hidden.mjs";
import type { IZVisibility } from "./visibility.mjs";
import { ZVisible } from "./visible.mjs";

describe("Visibility", () => {
  let _renderer: IZCircusSetup;
  let _driver: IZCircusDriver;

  const createTestTarget = async (element: ReactElement<IZVisibility>) => {
    _renderer = new ZCircusSetupRenderer(element);
    _driver = await _renderer.setup();

    return _driver;
  };

  afterEach(() => ZCircusDestroy.sequential(_driver, _renderer));

  describe("Hidden", () => {
    const createElement = (props?: Partial<IZVisibility>) => (
      <ZHidden on={true} {...props} />
    );

    it("should hide the children if on is true", async () => {
      // Arrange.
      const target = await createTestTarget(
        createElement({
          on: true,
          children: <ZButton label="Missing" />,
        }),
      );

      // Act.
      const actual = await ZCircusBy.optional(target, ZButtonComponentModel);

      // Assert.
      expect(actual).toBeNull();
    });

    it("should show the children if on is false", async () => {
      // Arrange.
      const target = await createTestTarget(
        createElement({
          on: false,
          children: <ZButton label="Missing" />,
        }),
      );

      // Act.
      const actual = await ZCircusBy.optional(target, ZButtonComponentModel);

      // Assert.
      expect(actual).not.toBeNull();
    });
  });

  describe("Visible", () => {
    const createElement = (props?: Partial<IZVisibility>) => (
      <ZVisible on={true} {...props} />
    );

    it("should hide the children if on is false", async () => {
      // Arrange.
      const target = await createTestTarget(
        createElement({
          on: false,
          children: <ZButton label="Missing" />,
        }),
      );

      // Act.
      const actual = await ZCircusBy.optional(target, ZButtonComponentModel);

      // Assert.
      expect(actual).toBeNull();
    });

    it("should show the children if on is true", async () => {
      // Arrange.
      const target = await createTestTarget(
        createElement({
          on: true,
          children: <ZButton label="Missing" />,
        }),
      );

      // Act.
      const actual = await ZCircusBy.optional(target, ZButtonComponentModel);

      // Assert.
      expect(actual).not.toBeNull();
    });
  });
});
