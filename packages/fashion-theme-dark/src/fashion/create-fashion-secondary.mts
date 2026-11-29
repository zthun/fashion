import { ZFashionBuilder, ZFashionStateBuilder } from "@zthun/fashion-theme";

/**
 * Builds the dark theme color scheme for secondary actions.
 */
export function createFashionSecondary() {
  return new ZFashionBuilder()
    .name("Secondary")
    .idle(
      new ZFashionStateBuilder()
        .foreground("#409CFF")
        /*
        .background(
          "linear-gradient(90deg, #1B5FAF 0%, #409CFF 50%, #2563EB 100%)",
        )
          */
        .contrast("#FFFFFF")
        .border("#409CFF")
        .build(),
    )
    .hover(
      new ZFashionStateBuilder()
        .foreground("#55A8FF")
        .background(
          "linear-gradient(90deg, #2563EB 0%, #55A8FF 50%, #2B5FB5 100%)",
        )
        .contrast("#FFFFFF")
        .border("#55A8FF")
        .build(),
    )
    .focus(
      new ZFashionStateBuilder()
        .foreground("#409CFF")
        .border("#9AD5FF")
        .build(),
    )
    .active(
      new ZFashionStateBuilder()
        .foreground("#2B5FB5")
        .background(
          "linear-gradient(90deg, #16498F 0%, #2B5FB5 50%, #1B4ED8 100%)",
        )
        .contrast("#E6EDF3")
        .border("#2B5FB5")
        .build(),
    )
    .build();
}
