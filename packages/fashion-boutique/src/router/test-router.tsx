import { Router, type RouterProps } from "react-router-dom";

/**
 * Props for supplying a location and navigator directly to a test router.
 */
export interface IZRouterProps extends RouterProps {}

/**
 * Creates a router with the supplied location and navigator for component tests.
 *
 * @param props -
 *        The low-level router props.
 */
export function ZTestRouter(props: IZRouterProps) {
  return <Router {...props} />;
}
