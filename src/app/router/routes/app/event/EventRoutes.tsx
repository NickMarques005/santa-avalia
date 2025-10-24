import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import CurrentEventEditRoutes from "./current-event/CurrentEventEditRoutes";
import CurrentEventLiveRoutes from "./current-event/CurrentEventLiveRoutes";
import AvailableEventsPage from "@/features/event/pages/view/AvailableEventsPage";
import CurrentEventViewRoutes from "./current-event/CurrentEventRoutes";
import AppRouteWrapper from "@/features/app/components/AppRouteWrapper/AppRouteWrapper";

const EventRoutes = [{
    path: EventPaths.ROOT, // "eventos"
    element: <AppRouteWrapper />,
    children: [
        { index: true, element: <AvailableEventsPage /> },

        // "/eventos/:slug"
        CurrentEventViewRoutes,

        // /eventos/editor/:slug/...
        CurrentEventEditRoutes,

        // /eventos/em-andamento/:slug/...
        CurrentEventLiveRoutes,
    ],
}];

export default EventRoutes;