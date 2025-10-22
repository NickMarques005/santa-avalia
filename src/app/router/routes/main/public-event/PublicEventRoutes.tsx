import { RouteObject } from "react-router-dom";
import DefaultStructure from "@/features/app/components/DefaultStructure";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import NextEventsPage from "@/features/main/pages/NextEventsPage";
import CompletedEventsPage from "@/features/main/pages/CompletedEventsPage";
import EventDetailsPage from "@/features/main/pages/EventDetailsPage";
import { CompletePublicEventPaths, PublicEventPaths } from "@/shared/constants/paths/main/publicEventPaths";

const PublicEventRoutes: RouteObject[] = [
  {
    path: CompletePublicEventPaths.ROOT,
    element: <DefaultStructure />,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true, element: <NextEventsPage /> },

      // /eventos/concluidos
      {
        path: PublicEventPaths.COMPLETED,
        element: <CompletedEventsPage />,
      },

      // /eventos/:eventId
      {
        path: PublicEventPaths.VIEW,
        element: <EventDetailsPage />,
      },
    ],
  },
];

export default PublicEventRoutes;