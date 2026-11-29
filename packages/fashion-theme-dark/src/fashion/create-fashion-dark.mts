import { ZFashionBuilder, ZFashionStateBuilder } from "@zthun/fashion-theme";

/**
 * Builds the dark theme color scheme for dark neutral surfaces.
 */
export function createFashionDark() {
  return new ZFashionBuilder()
    .name("Dark")
    .idle(
      new ZFashionStateBuilder()
        .foreground("#04070B")
        .background("linear-gradient(180deg, #05080D 0%, #020406 100%)")
        .contrast("#E6EDF3")
        .border("#0C131B")
        .build(),
    )
    .hover(
      new ZFashionStateBuilder()
        .background("linear-gradient(180deg, #0C141C 0%, #091018 100%)")
        .border("#1A2432")
        .build(),
    )
    .focus(new ZFashionStateBuilder().border("#409CFF").build())
    .active(
      new ZFashionStateBuilder()
        .background("linear-gradient(180deg, #070C11 0%, #05090D 100%)")
        .border("#2B5FB5")
        .build(),
    )
    .build();
}
