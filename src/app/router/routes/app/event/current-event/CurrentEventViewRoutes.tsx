import { RouteObject } from "react-router-dom";
import { CurrentEventViewPaths } from "@/shared/constants/paths/app/event/currentEventPaths";
import { lazy } from "react";

const CurrentEventViewPageStructure = lazy(
  () => import("@/features/events/components/CurrentEventViewStructure"),
);
const CurrentEventViewPage = lazy(
  () => import("@/features/events/pages/view/CurrentEventViewPage"),
);

const CurrentEventViewRoutes: RouteObject = {
  // path is the id route used under /eventos
  path: CurrentEventViewPaths.VIEW_ROUTE, // ":id"
  element: <CurrentEventViewPageStructure />,
  children: [{ index: true, element: <CurrentEventViewPage /> }],
};

export default CurrentEventViewRoutes;
