import { lazy } from "react";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import CurrentEventEditRoutes from "./current-event/CurrentEventEditRoutes";
import CurrentEventLiveRoutes from "./current-event/CurrentEventLiveRoutes";
import CurrentEventPostEventRoutes from "./current-event/CurrentEventPostEventRoutes";
import CurrentEventViewRoutes from "./current-event/CurrentEventViewRoutes";

const AppRouteWrapper = lazy(() => import("@/features/app/components/AppRouteWrapper/AppRouteWrapper"));

const AvailableEventsPage = lazy(
  () => import("@/features/events/subfeatures/view/pages/AvailableEventsPage"),
);

const EventRoutes = [
  {
    path: EventPaths.ROOT,
    element: <AppRouteWrapper />,
    children: [
      { index: true, element: <AvailableEventsPage /> },
      CurrentEventViewRoutes,
      CurrentEventEditRoutes,
      CurrentEventLiveRoutes,
      CurrentEventPostEventRoutes,
    ],
  },
];

export default EventRoutes;
