import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { CompletePublicEventPaths, PublicEventPaths } from "@/shared/constants/paths/main/publicEventPaths";
import PublicEventDetailsRoutes from "./PublicEventDetailsRoutes";

const EventsLandingPage = lazy(() => import("@/features/main/pages/EventsLandingPage"));
const AllEventsPage     = lazy(() => import("@/features/main/pages/AllEventsPage/AllEventsPage"));

const PublicEventRoutes: RouteObject[] = [
  {
    path: CompletePublicEventPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true,                         element: <EventsLandingPage /> },
      { path: PublicEventPaths.EXPLORE,      element: <AllEventsPage /> },
      PublicEventDetailsRoutes,
    ],
  },
];

export default PublicEventRoutes;