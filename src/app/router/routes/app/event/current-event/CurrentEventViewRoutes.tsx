import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { CurrentEventViewPaths } from "@/shared/constants/paths/app/event/currentEventPaths";

const CurrentEventViewRoutes: RouteObject = {
  // path is the id route used under /eventos
  path: CurrentEventViewPaths.VIEW_ROUTE, // ":id"
  lazy: lazyPage(() => import("@/features/events/subfeatures/view/components/CurrentEventViewStructure")),
  children: [{ index: true, lazy: lazyPage(() => import("@/features/events/subfeatures/view/pages/CurrentEventViewPage")) }],
};

export default CurrentEventViewRoutes;
