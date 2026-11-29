import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZChartComponentModel } from "@zthun/fashion-boutique";

/**
 * Locates the progress bars for the character statistics demo.
 */
export class ZChartPageProgressComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZChartPage-progress";

  private chart(name: string): Promise<ZChartComponentModel> {
    return ZCircusBy.first(this.driver, ZChartComponentModel, name);
  }

  /**
   * Finds the hit points bar.
   */
  public hp = this.chart.bind(this, "hp");
  /**
   * Finds the attack bar.
   */
  public attack = this.chart.bind(this, "attack");
  /**
   * Finds the defense bar.
   */
  public defense = this.chart.bind(this, "defense");
  /**
   * Finds the intelligence bar.
   */
  public intelligence = this.chart.bind(this, "intelligence");
  /**
   * Finds the speed bar.
   */
  public speed = this.chart.bind(this, "speed");
}
