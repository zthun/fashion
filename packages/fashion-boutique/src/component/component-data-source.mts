import type { IZDataSource } from "@zthun/helpful-query";

/**
 * Props for a component that queries a data source.
 */
export interface IZComponentDataSource<T = any> {
  /**
   * The source used to retrieve or count matching records.
   */
  dataSource?: IZDataSource<T>;
}
