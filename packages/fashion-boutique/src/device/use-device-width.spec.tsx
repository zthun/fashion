import { type IZCircusSetup, ZCircusDestroy } from "@zthun/cirque";
import type { IZCircusReactHook } from "@zthun/cirque-du-react";
import { ZCircusSetupHook } from "@zthun/cirque-du-react";
import type { IZFashionDevice } from "@zthun/fashion-tailor";
import { ZFashionDevice, ZSizeFixed } from "@zthun/fashion-tailor";
import type { ZMutable } from "@zthun/helpful-fn";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mock } from "vitest-mock-extended";

import { ZFashionDeviceContext } from "../theme/fashion.mjs";
import { useDeviceWidth } from "./use-device-width.mjs";

describe("UseDeviceWidth", () => {
  let _driver: IZCircusReactHook<ZSizeFixed, unknown>;
  let _hook: IZCircusSetup<IZCircusReactHook<ZSizeFixed, unknown>>;

  afterEach(() => ZCircusDestroy.sequential(_driver, _hook));
  afterEach(() => vi.unstubAllGlobals());

  const createTestTarget = async (device: IZFashionDevice, width: number) => {
    vi.stubGlobal("innerWidth", width);

    _hook = new ZCircusSetupHook(() => useDeviceWidth(), {
      wrapper: ({ children }) => (
        <ZFashionDeviceContext value={device}>{children}</ZFashionDeviceContext>
      ),
    });

    _driver = await _hook.setup();
    return _driver;
  };

  describe("Fallback", () => {
    it("should return extra large if no size range matches", async () => {
      // Arrange.
      const device = mock<ZMutable<IZFashionDevice>>();
      device.xs = 100;
      device.sm = 200;
      device.md = 300;
      device.lg = 400;
      device.xl = 500;
      const target = await createTestTarget(device, device.xl + 1);

      // Act.
      const actual = await target.current();

      // Assert.
      expect(actual).toEqual(ZSizeFixed.ExtraLarge);
    });
  });

  describe("Size", () => {
    const device = new ZFashionDevice();

    it("should always render extra small on server side rendering", () => {
      vi.stubGlobal("innerWidth", device.md);

      function DeviceWidth() {
        return <span>{useDeviceWidth()}</span>;
      }

      const html = renderToString(
        <ZFashionDeviceContext value={device}>
          <DeviceWidth />
        </ZFashionDeviceContext>,
      );

      expect(html).toEqual(`<span>${ZSizeFixed.ExtraSmall}</span>`);
    });

    it.each<[ZSizeFixed, number]>([
      [ZSizeFixed.ExtraSmall, device.xs],
      [ZSizeFixed.Small, device.sm],
      [ZSizeFixed.Medium, device.md],
      [ZSizeFixed.Large, device.lg],
      [ZSizeFixed.ExtraLarge, device.lg + 1],
    ])("should return %s for a width of %i", async (expected, width) => {
      // Arrange.
      const target = await createTestTarget(device, width);

      // Act.
      const actual = await target.current();

      // Assert.
      expect(actual).toEqual(expected);
    });

    it("should update the device size when a resize crosses a breakpoint", async () => {
      // Arrange.
      const target = await createTestTarget(device, device.sm);

      // Act.
      vi.stubGlobal("innerWidth", device.sm + 1);
      window.dispatchEvent(new Event("resize"));
      await target.rerender();

      // Assert.
      expect(await target.current()).toEqual(ZSizeFixed.Medium);
    });
  });
});
