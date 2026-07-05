import { lazy } from "react";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import AppRouteWrapper from "@/features/app/components/AppRouteWrapper/AppRouteWrapper";
import CurrentEventEditRoutes from "./current-event/CurrentEventEditRoutes";
import CurrentEventLiveRoutes from "./current-event/CurrentEventLiveRoutes";
import CurrentEventViewRoutes from "./current-event/CurrentEventViewRoutes";

const AvailableEventsPage = lazy(
  () => import("@/features/events/pages/view/AvailableEventsPage"),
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
    ],
  },
];

export default EventRoutes;
