import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation as _useLocation,
  useNavigate as _useNavigate,
  useParams as _useParams,
} from "react-router-dom";

/**
 * A hash-based router that stores navigation paths after the URL fragment marker.
 */
export const ZRouter = HashRouter;
/**
 * Declares a route within a route map.
 */
export const ZRoute = Route;
/**
 * Selects the route that matches the current location.
 */
export const ZRouteMap = Routes;
/**
 * Navigates to a new location when rendered.
 */
export const ZNavigate = Navigate;
/**
 * Renders the currently matched child route.
 */
export const ZOutlet = Outlet;

/**
 * Returns a function for navigating from the active router.
 */
export const useNavigate: () => (route: string) => void = _useNavigate;
/**
 * Returns the active router location.
 */
export const useLocation = _useLocation;
/**
 * Returns parameters captured by the current route pattern.
 */
export const useParams = _useParams;
