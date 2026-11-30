import { lazyPage } from "@/app/router/helpers/lazyPage";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import CurrentEventEditRoutes from "./current-event/CurrentEventEditRoutes";
import CurrentEventLiveRoutes from "./current-event/CurrentEventLiveRoutes";
import CurrentEventPostEventRoutes from "./current-event/CurrentEventPostEventRoutes";
import CurrentEventViewRoutes from "./current-event/CurrentEventViewRoutes";

const EventRoutes = [
  {
    path: EventPaths.ROOT,
    lazy: lazyPage(() => import("@/features/app/components/AppRouteWrapper/AppRouteWrapper")),
    children: [
      { index: true, lazy: lazyPage(() => import("@/features/events/subfeatures/view/pages/AvailableEventsPage")) },
      CurrentEventViewRoutes,
      CurrentEventEditRoutes,
      CurrentEventLiveRoutes,
      CurrentEventPostEventRoutes,
    ],
  },
];

export default EventRoutes;
