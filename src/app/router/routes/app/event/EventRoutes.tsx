import { Outlet } from "react-router-dom";
import { EventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import EditEventRoutes from "./current-event/CurrentEventEditRoutes";
import LiveEventRoutes from "./current-event/CurrentEventLiveRoutes";
import AvailableEventsPage from "@/features/event/pages/view/AvailableEventsPage";
import CurrentEventViewRoutes from "./current-event/CurrentEventRoutes";

const EventRoutes = [{
    path: EventPaths.ROOT, // "eventos"
    element: <Outlet />,
    children: [
        { index: true, element: <AvailableEventsPage /> },

        // "/eventos/:slug"
        CurrentEventViewRoutes,

        // /eventos/editor/:slug/...
        EditEventRoutes,

        // /eventos/em-andamento/:slug/...
        LiveEventRoutes,
    ],
}];

export default EventRoutes;